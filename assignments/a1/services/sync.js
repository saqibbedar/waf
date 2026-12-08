import {
    RemoteTeam, LocalTeam,
    RemotePlayer, LocalPlayer,
    RemoteSeries, LocalSeries,
    RemoteMatch, LocalMatch,
} from "../models/index.js";
import { upsertBoth } from "../utils/index.js";
import { getScorePanel, getWorldCupFinal, getPlayerProfile } from "./espn.js";

// save teams and return { espnId: _id }
const saveTeams = async (teams, extra = {}) => {
    const unique = [...new Map(teams.map((team) => [team.espnId, team])).values()];
    const ids = await Promise.all(
        unique.map((team) => upsertBoth(RemoteTeam, LocalTeam, team.espnId, { ...team, ...extra }))
    );
    return Object.fromEntries(unique.map((team, i) => [team.espnId, ids[i]]));
};

// save matches with references to their series and teams
const saveMatches = async (matches, seriesIds, extraTeam = {}) => {
    const teamIds = await saveTeams(matches.flatMap((match) => match.teams), extraTeam);

    await Promise.all(
        matches.map(({ espnId, seriesEspnId, teams, ...data }) =>
            upsertBoth(RemoteMatch, LocalMatch, espnId, {
                ...data,
                series: seriesIds[seriesEspnId],
                teams: teams.map((team) => teamIds[team.espnId]),
            })
        )
    );
};

// fetch recent/live matches and series from ESPN and save them in both dbs
export const syncMatches = async () => {
    const { series, matches } = await getScorePanel();

    const ids = await Promise.all(series.map((item) => upsertBoth(RemoteSeries, LocalSeries, item.espnId, item)));
    const seriesIds = Object.fromEntries(series.map((item, i) => [item.espnId, ids[i]]));

    await saveMatches(matches, seriesIds);
    return matches.length;
};

// fetch the T20 World Cup final, both teams and their players and save them in both dbs
export const syncWorldCupFinal = async () => {
    const { series, match, squads } = await getWorldCupFinal();

    const seriesId = await upsertBoth(RemoteSeries, LocalSeries, series.espnId, series);
    await saveMatches([match], { [series.espnId]: seriesId }, { isFinalist: true });

    const teamIds = await saveTeams(squads.map((squad) => squad.team), { isFinalist: true });
    const players = squads.flatMap((squad) =>
        squad.players.map((player) => ({ ...player, team: teamIds[squad.team.espnId] }))
    );

    await Promise.all(
        players.map(async (player) => {
            const profile = await getPlayerProfile(player.espnId).catch(() => ({}));
            await upsertBoth(RemotePlayer, LocalPlayer, player.espnId, { ...player, ...profile });
        })
    );

    return players.length;
};

export const syncAll = async () => {
    const matches = await syncMatches();
    const players = await syncWorldCupFinal();
    console.log(`ESPN sync done: ${matches} matches, ${players} players`);
};
