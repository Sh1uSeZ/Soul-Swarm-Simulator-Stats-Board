// The settings of the robot
export const UNIVERSE_ID = "10792041222"; // Soul Swarm Simulator (not a secret)
export const SOURCE = process.env.STATS_SOURCE === "Studio" ? "Studio" : "Live"; // Live = the real game
export const DATA_STORE = SOURCE === "Live" ? "SSS_Global" : "SSS_Global_Studio"; // the same names as in GlobalStats in the game
export const PARTS = 6; // the same number as PARTS in GlobalStats
export const DAYS_BACK = 30; // so many days are filled in when the robot runs for the first time

// These numbers are saved for every single day (for the day by day chart)
export const KEEP_PER_DAY = ["Ecto_All", "Ecto_Green", "Ecto_White", "Ecto_Blue", "FragmentsEarned", "SoulsSpent", "MobsBeaten", "BlocksDug", "Visits", "NewPlayers", "MinutesPlayed", "QuestsDone"];
