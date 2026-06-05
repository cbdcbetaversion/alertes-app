import { useCallback, useState } from "react";
import type { backendInterface } from "../backend.d";

export interface ContactConfig {
  name: string;
  phone: string;
}

function loadFromStorage(): ContactConfig {
  try {
    return {
      name: localStorage.getItem("alertes_contact_name") || "",
      phone: localStorage.getItem("alertes_contact_phone") || "",
    };
  } catch {
    return { name: "", phone: "" };
  }
}

function saveToStorage(config: ContactConfig) {
  try {
    localStorage.setItem("alertes_contact_name", config.name);
    localStorage.setItem("alertes_contact_phone", config.phone);
  } catch {
    // ignore
  }
}

function clearStorage() {
  try {
    localStorage.removeItem("alertes_contact_name");
    localStorage.removeItem("alertes_contact_phone");
    localStorage.removeItem("alertes_setup_done");
  } catch {
    // ignore
  }
}

export function useContactConfig(actor: backendInterface | null) {
  const [config, setConfig] = useState<ContactConfig>(loadFromStorage);
  const [isSaving, setIsSaving] = useState(false);

  const saveConfig = useCallback(
    async (name: string, phone: string, theme = "dark") => {
      setIsSaving(true);
      const newConfig = { name, phone };
      saveToStorage(newConfig);
      setConfig(newConfig);

      if (actor) {
        type ConfigActor = typeof actor & {
          saveUserConfig: (
            name: string,
            phone: string,
            theme: string,
          ) => Promise<void>;
          getUserConfig: () => Promise<{
            contactName: string;
            contactPhone: string;
            theme: string;
          }>;
        };
        const typedActor = actor as ConfigActor;
        try {
          await typedActor.saveUserConfig(name, phone, theme);
        } catch {
          // Backend unavailable, localStorage already saved
        }
      }
      setIsSaving(false);
    },
    [actor],
  );

  /**
   * Load config from backend. If backend returns a valid contact,
   * it updates localStorage cache (performance) AND state.
   * Returns the theme string or null.
   */
  const loadFromBackend = useCallback(async () => {
    if (!actor) return null;
    type ConfigActor = typeof actor & {
      saveUserConfig: (
        name: string,
        phone: string,
        theme: string,
      ) => Promise<void>;
      getUserConfig: () => Promise<{
        contactName: string;
        contactPhone: string;
        theme: string;
      }>;
    };
    try {
      const backendConfig = await (actor as ConfigActor).getUserConfig();
      if (backendConfig.contactName && backendConfig.contactPhone) {
        const newConfig = {
          name: backendConfig.contactName,
          phone: backendConfig.contactPhone,
        };
        saveToStorage(newConfig);
        setConfig(newConfig);
        return backendConfig.theme || "dark";
      }
    } catch {
      // Use localStorage fallback
    }
    return null;
  }, [actor]);

  /**
   * Clear config from both state and localStorage.
   * Used on logout.
   */
  const clearConfig = useCallback(() => {
    clearStorage();
    setConfig({ name: "", phone: "" });
  }, []);

  return { config, saveConfig, loadFromBackend, clearConfig, isSaving };
}
