import { useActor } from "@caffeineai/core-infrastructure";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";

const STORAGE_KEY = "alertes_app_rating";

function getStoredRating(): number | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v ? Number(v) : null;
  } catch {
    return null;
  }
}

function saveLocalRating(score: number) {
  try {
    localStorage.setItem(STORAGE_KEY, String(score));
  } catch {
    // ignore
  }
}

interface DistributionData {
  counts: number[];
  total: number;
  average: number;
}

export default function StarRating() {
  const { actor } = useActor(createActor);
  const [voted, setVoted] = useState<number | null>(getStoredRating);
  const [hovered, setHovered] = useState<number | null>(null);
  const [distribution, setDistribution] = useState<DistributionData>({
    counts: [0, 0, 0, 0, 0],
    total: 0,
    average: 0,
  });
  const [loading, setLoading] = useState(true);

  type RatingActor = typeof actor & {
    getRatingDistribution: () => Promise<bigint[]>;
    getRatingStats: () => Promise<{ average: number; votes: bigint }>;
    submitRating: (score: bigint) => Promise<void>;
  };

  const fetchDistribution = useCallback(async () => {
    if (!actor) return;
    const ratingActor = actor as RatingActor | null;
    try {
      const [dist, stats] = await Promise.all([
        ratingActor!.getRatingDistribution(),
        ratingActor!.getRatingStats(),
      ]);
      const counts = dist.map(Number);
      const total = Number(stats.votes);
      setDistribution({
        counts,
        total,
        average: stats.average,
      });
    } catch {
      // fallback
    } finally {
      setLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    if (actor) fetchDistribution();
  }, [actor, fetchDistribution]);

  const handleVote = async (score: number) => {
    if (voted !== null) return;
    saveLocalRating(score);
    setVoted(score);

    setDistribution((prev) => {
      const newCounts = [...prev.counts];
      newCounts[score - 1] += 1;
      const newTotal = prev.total + 1;
      const newSum =
        prev.counts.reduce((acc, c, i) => acc + c * (i + 1), 0) + score;
      return { counts: newCounts, total: newTotal, average: newSum / newTotal };
    });

    toast.success(
      `Merci pour votre avis ! Vous avez donné ${score} étoile${score > 1 ? "s" : ""}.`,
    );

    if (actor) {
      const ratingActor = actor as RatingActor | null;
      try {
        await ratingActor!.submitRating(BigInt(score));
        await fetchDistribution();
      } catch {
        // localStorage vote saved
      }
    }
  };

  const activeScore = hovered ?? voted ?? 0;

  const lovedCount = distribution.counts[3] + distribution.counts[4];
  const neutralCount = distribution.counts[2];
  const dislikedCount = distribution.counts[0] + distribution.counts[1];
  const lovedPct =
    distribution.total > 0
      ? Math.round((lovedCount / distribution.total) * 100)
      : 0;
  const neutralPct =
    distribution.total > 0
      ? Math.round((neutralCount / distribution.total) * 100)
      : 0;
  const dislikedPct =
    distribution.total > 0
      ? Math.round((dislikedCount / distribution.total) * 100)
      : 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      className="mb-16 text-center"
      data-ocid="landing.rating.section"
    >
      <div
        className="rounded-2xl p-6 neon-border"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(var(--alert-red) / 0.05) 0%, transparent 70%), oklch(var(--card))",
        }}
      >
        <h2 className="text-xl font-bold mb-1">Vous aimez Alertes.App ?</h2>
        <p className="text-xs text-muted-foreground mb-5">
          Donnez votre avis — vote unique, visible par tous
        </p>

        {/* Étoiles */}
        <div
          className="flex items-center justify-center gap-2 mb-3"
          onMouseLeave={() => setHovered(null)}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <motion.button
              key={star}
              type="button"
              data-ocid="landing.rating.toggle"
              whileHover={{ scale: voted !== null ? 1 : 1.2 }}
              whileTap={{ scale: voted !== null ? 1 : 0.9 }}
              onMouseEnter={() => voted === null && setHovered(star)}
              onClick={() => handleVote(star)}
              disabled={voted !== null}
              className="text-3xl transition-all duration-150 focus:outline-none disabled:cursor-default"
              style={{
                color:
                  star <= activeScore
                    ? "oklch(0.82 0.18 85)"
                    : "oklch(0.4 0.02 0)",
                filter:
                  star <= activeScore
                    ? "drop-shadow(0 0 6px oklch(0.82 0.18 85 / 0.6))"
                    : "none",
              }}
              aria-label={`${star} étoile${star > 1 ? "s" : ""}`}
            >
              ★
            </motion.button>
          ))}
        </div>

        {/* Confirmation vote */}
        {voted !== null ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-sm font-semibold mb-4"
            style={{ color: "oklch(0.82 0.18 85)" }}
            data-ocid="landing.rating.success_state"
          >
            ✓ Votre note a été enregistrée — {voted}/5 étoile
            {voted > 1 ? "s" : ""}
          </motion.p>
        ) : (
          <p className="text-xs text-muted-foreground mb-4">
            Cliquez sur une étoile pour voter
          </p>
        )}

        {/* Note moyenne + total */}
        {!loading && distribution.total > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-center gap-1.5 mb-5">
              <span
                className="text-3xl font-black"
                style={{ color: "oklch(0.82 0.18 85)" }}
              >
                {distribution.average.toFixed(1)}
              </span>
              <span className="text-muted-foreground text-sm">/5</span>
              <span
                className="ml-2 text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{
                  background: "oklch(0.82 0.18 85 / 0.12)",
                  color: "oklch(0.82 0.18 85)",
                }}
              >
                {distribution.total} vote{distribution.total > 1 ? "s" : ""}
              </span>
            </div>

            {/* 3 blocs essentiels */}
            <div className="flex items-stretch justify-center gap-3">
              <div
                className="flex-1 max-w-[120px] rounded-xl p-3 flex flex-col items-center gap-1"
                style={{
                  background: "oklch(0.25 0.07 150 / 0.25)",
                  border: "1px solid oklch(0.65 0.2 150 / 0.3)",
                }}
              >
                <span className="text-xl">👍</span>
                <span
                  className="text-lg font-black"
                  style={{ color: "oklch(0.65 0.2 150)" }}
                >
                  {lovedPct}%
                </span>
                <span className="text-xs text-muted-foreground">Ont aimé</span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: "oklch(0.65 0.2 150)" }}
                >
                  {lovedCount} vote{lovedCount !== 1 ? "s" : ""}
                </span>
              </div>

              <div
                className="flex-1 max-w-[120px] rounded-xl p-3 flex flex-col items-center gap-1"
                style={{
                  background: "oklch(0.15 0.02 0 / 0.4)",
                  border: "1px solid oklch(var(--border))",
                }}
              >
                <span className="text-xl">🤔</span>
                <span className="text-lg font-black text-muted-foreground">
                  {neutralPct}%
                </span>
                <span className="text-xs text-muted-foreground">Neutres</span>
                <span className="text-xs font-semibold text-muted-foreground">
                  {neutralCount} vote{neutralCount !== 1 ? "s" : ""}
                </span>
              </div>

              <div
                className="flex-1 max-w-[120px] rounded-xl p-3 flex flex-col items-center gap-1"
                style={{
                  background: "oklch(var(--alert-red) / 0.08)",
                  border: "1px solid oklch(var(--alert-red) / 0.25)",
                }}
              >
                <span className="text-xl">👎</span>
                <span
                  className="text-lg font-black"
                  style={{ color: "oklch(var(--alert-red))" }}
                >
                  {dislikedPct}%
                </span>
                <span className="text-xs text-muted-foreground">
                  Moins aimé
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: "oklch(var(--alert-red))" }}
                >
                  {dislikedCount} vote{dislikedCount !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {!loading && distribution.total === 0 && voted === null && (
          <p className="text-xs text-muted-foreground/50 mt-2">
            Soyez le premier à donner votre avis !
          </p>
        )}
      </div>
    </motion.section>
  );
}
