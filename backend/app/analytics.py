"""Pandas & NumPy mood and platform analytics (strictly non-diagnostic)."""

from datetime import date, timedelta
import numpy as np
import pandas as pd

# Wellbeing valence scale (1-5) purely for visual chart trends — NOT a diagnostic score.
MOOD_VALENCE_MAP = {
    "Happy": 5,
    "Motivated": 5,
    "Relaxed": 4,
    "Anxious": 2,
    "Stressed": 2,
    "Lonely": 2,
    "Sad": 1,
    "Angry": 1,
}

ALL_MOODS = [
    "Happy",
    "Sad",
    "Anxious",
    "Stressed",
    "Angry",
    "Lonely",
    "Relaxed",
    "Motivated",
]


def compute_mood_analytics(entries: list[dict]) -> dict:
    """Compute weekly, monthly, and distribution statistics using Pandas and NumPy."""
    today = date.today()
    week_dates = [(today - timedelta(days=i)).isoformat() for i in range(6, -1, -1)]
    month_dates = [(today - timedelta(days=i)).isoformat() for i in range(29, -1, -1)]

    if not entries:
        return {
            "total_entries": 0,
            "most_frequent_mood": None,
            "average_intensity": 0.0,
            "weekly_calm_index": 0.0,
            "mood_variability": 0.0,
            "current_streak_days": 0,
            "weekly_chart": [{"date": d, "label": d[5:], "entries": 0, "wellbeing_score": None, "intensity": None} for d in week_dates],
            "monthly_chart": [{"date": d, "label": d[5:], "entries": 0, "wellbeing_score": None} for d in month_dates],
            "mood_distribution": [{"mood": m, "count": 0} for m in ALL_MOODS],
            "disclaimer": (
                "Mood patterns help you reflect on daily emotional shifts. "
                "They do not diagnose any mental health condition."
            ),
        }

    df = pd.DataFrame(entries)
    df["entry_date_str"] = df["entry_date"].astype(str).str.slice(0, 10)
    df["valence"] = df["mood"].map(MOOD_VALENCE_MAP).fillna(3).astype(float)
    df["intensity"] = pd.to_numeric(df["intensity"], errors="coerce").fillna(3).astype(float)

    # Weekly chart (last 7 days)
    week_df = df[df["entry_date_str"].isin(week_dates)]
    weekly_grouped = week_df.groupby("entry_date_str").agg(
        entries=("id", "count"),
        wellbeing_score=("valence", "mean"),
        intensity=("intensity", "mean"),
    )
    weekly_chart = []
    for d in week_dates:
        if d in weekly_grouped.index:
            row = weekly_grouped.loc[d]
            weekly_chart.append(
                {
                    "date": d,
                    "label": d[5:],
                    "entries": int(row["entries"]),
                    "wellbeing_score": round(float(row["wellbeing_score"]), 2),
                    "intensity": round(float(row["intensity"]), 2),
                }
            )
        else:
            weekly_chart.append(
                {
                    "date": d,
                    "label": d[5:],
                    "entries": 0,
                    "wellbeing_score": None,
                    "intensity": None,
                }
            )

    # Monthly chart (last 30 days)
    month_df = df[df["entry_date_str"].isin(month_dates)]
    monthly_grouped = month_df.groupby("entry_date_str").agg(
        entries=("id", "count"),
        wellbeing_score=("valence", "mean"),
    )
    monthly_chart = []
    for d in month_dates:
        if d in monthly_grouped.index:
            row = monthly_grouped.loc[d]
            monthly_chart.append(
                {
                    "date": d,
                    "label": d[5:],
                    "entries": int(row["entries"]),
                    "wellbeing_score": round(float(row["wellbeing_score"]), 2),
                }
            )
        else:
            monthly_chart.append(
                {
                    "date": d,
                    "label": d[5:],
                    "entries": 0,
                    "wellbeing_score": None,
                }
            )

    # Distribution across all 8 mood categories
    counts = df["mood"].value_counts().to_dict()
    mood_distribution = [{"mood": m, "count": int(counts.get(m, 0))} for m in ALL_MOODS]

    # NumPy summary metrics
    valence_arr = df["valence"].to_numpy(dtype=float)
    intensity_arr = df["intensity"].to_numpy(dtype=float)
    weekly_vals = week_df["valence"].to_numpy(dtype=float) if not week_df.empty else valence_arr

    most_frequent_mood = str(df["mood"].mode().iloc[0])
    weekly_calm_index = round(float(np.mean(weekly_vals)), 2) if weekly_vals.size > 0 else 0.0
    mood_variability = round(float(np.std(valence_arr)), 2) if valence_arr.size > 1 else 0.0
    average_intensity = round(float(np.mean(intensity_arr)), 2)

    # Calculate consecutive check-in streak ending today or yesterday
    logged_dates = set(df["entry_date_str"].tolist())
    streak = 0
    cursor_date = today if today.isoformat() in logged_dates else today - timedelta(days=1)
    while cursor_date.isoformat() in logged_dates:
        streak += 1
        cursor_date -= timedelta(days=1)

    return {
        "total_entries": int(len(df)),
        "most_frequent_mood": most_frequent_mood,
        "average_intensity": average_intensity,
        "weekly_calm_index": weekly_calm_index,
        "mood_variability": mood_variability,
        "current_streak_days": streak,
        "weekly_chart": weekly_chart,
        "monthly_chart": monthly_chart,
        "mood_distribution": mood_distribution,
        "disclaimer": (
            "Mood patterns help you reflect on daily emotional shifts. "
            "They do not diagnose any mental health condition."
        ),
    }


def compute_admin_platform_stats(
    users: list[dict],
    helplines: list[dict],
    articles: list[dict],
    tracks: list[dict],
    moods: list[dict],
    exercises: list[dict],
) -> dict:
    """Aggregate platform-wide statistics for the admin dashboard using Pandas."""
    mood_breakdown = []
    if moods:
        mood_df = pd.DataFrame(moods)
        counts = mood_df["mood"].value_counts()
        mood_breakdown = [{"mood": str(k), "count": int(v)} for k, v in counts.items()]

    verified_count = sum(1 for h in helplines if h.get("is_verified"))
    total_exercise_minutes = round(
        sum(int(e.get("duration_seconds", 0)) for e in exercises) / 60.0, 1
    )

    return {
        "totals": {
            "users": len(users),
            "active_users": sum(1 for u in users if u.get("is_active", True)),
            "helplines": len(helplines),
            "verified_helplines": verified_count,
            "articles": len(articles),
            "music_tracks": len(tracks),
            "mood_entries": len(moods),
            "exercise_sessions": len(exercises),
            "total_exercise_minutes": total_exercise_minutes,
        },
        "mood_breakdown": mood_breakdown,
    }
