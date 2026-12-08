// ESPN public JSON endpoints (no api key needed)
// all ESPN response mapping is kept in this file, if ESPN changes shape only this file needs a fix

const BASE_URL = "https://site.api.espn.com/apis";
const WORLD_CUP_ID = "8604"; // ICC Men's T20 World Cup

const getJSON = async (url) => {
    const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`ESPN request failed (${res.status}): ${url}`);
    return res.json();
};

const toTeam = (team) => ({
    espnId: team.id,
    name: team.displayName,
    abbreviation: team.abbreviation,
    logo: team.logo || team.logos?.[0]?.href || "",
});

const toMatch = (event, seriesEspnId) => {
    const competition = event.competitions?.[0] || {};
    const competitors = competition.competitors || [];
    return {
        espnId: event.id,
        seriesEspnId,
        name: event.name,
        date: event.date,
        format: competition.class?.generalClassCard || "",
        venue: competition.venue?.fullName || "",
        state: event.status?.type?.state || "pre",
        status: event.status?.summary || event.status?.type?.description || "",
        teams: competitors.map((c) => toTeam(c.team)),
        scores: competitors.map((c) => ({ team: c.team.abbreviation, score: c.score || "-" })),
    };
};

// recent, live and upcoming matches of all running series
export const getScorePanel = async () => {
    const data = await getJSON(`${BASE_URL}/site/v2/sports/cricket/scorepanel`);
    const series = [];
    const matches = [];

    for (const item of data.scores || []) {
        const league = item.leagues?.[0];
        if (!league) continue;

        const dates = league.calendar || [];
        series.push({
            espnId: league.id,
            name: league.name,
            startDate: dates[0] || item.events?.[0]?.date,
            endDate: dates[dates.length - 1] || item.events?.[0]?.date,
        });

        (item.events || []).forEach((event) => matches.push(toMatch(event, league.id)));
    }

    return { series, matches };
};

// read player's batting and bowling numbers from a match roster entry
const toStats = (entry) => {
    const values = {};
    for (const innings of entry.linescores || []) {
        for (const line of innings.linescores || []) {
            for (const category of line.statistics?.categories || []) {
                category.stats.forEach((stat) => (values[stat.name] = Number(stat.value) || 0));
            }
        }
    }
    return {
        runs: values.runs || 0,
        balls: values.ballsFaced || 0,
        fours: values.fours || 0,
        sixes: values.sixes || 0,
        strikeRate: values.strikeRate || 0,
        overs: values.overs || 0,
        wickets: values.wickets || 0,
        conceded: values.conceded || 0,
        economy: values.economyRate || 0,
    };
};

// final of the latest ICC Men's T20 World Cup with both playing XIs
export const getWorldCupFinal = async () => {
    const board = await getJSON(`${BASE_URL}/site/v2/sports/cricket/${WORLD_CUP_ID}/scoreboard`);
    const event = board.events?.[board.events.length - 1];
    if (!event) throw new Error("World Cup final not found on ESPN");

    const summary = await getJSON(
        `${BASE_URL}/site/v2/sports/cricket/${WORLD_CUP_ID}/summary?event=${event.id}`
    );
    const league = board.leagues?.[0] || {};

    return {
        series: {
            espnId: WORLD_CUP_ID,
            name: league.name || "ICC Men's T20 World Cup",
            startDate: event.date,
            endDate: event.date,
        },
        match: toMatch(event, WORLD_CUP_ID),
        squads: (summary.rosters || []).map((roster) => ({
            team: toTeam(roster.team),
            players: (roster.roster || []).map((entry) => ({
                espnId: entry.athlete.id,
                name: entry.athlete.displayName,
                fullName: entry.athlete.fullName,
                role: entry.athlete.position?.name || "",
                captain: entry.captain === true,
                image: entry.athlete.headshot?.href || "",
                stats: toStats(entry),
            })),
        })),
    };
};

// player profile (date of birth, batting and bowling style)
export const getPlayerProfile = async (espnId) => {
    const { athlete } = await getJSON(`${BASE_URL}/common/v3/sports/cricket/athletes/${espnId}`);
    return {
        dateOfBirth: athlete.displayDOB || "",
        age: athlete.age || null,
        battingStyle: athlete.batStyle?.[0]?.description || "",
        bowlingStyle: athlete.bowlStyle?.[0]?.description || "",
    };
};
