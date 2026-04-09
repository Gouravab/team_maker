package com.app.auto_team_generator.team.service;

import com.app.auto_team_generator.room.dto.TeamDto;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class TeamAllocationService {

    public List<TeamDto> allocate(List<String> participants, int teamCount) {
        if (participants.isEmpty()) {
            return List.of();
        }

        List<String> shuffled = new ArrayList<>(participants);
        Collections.shuffle(shuffled);

        List<List<String>> buckets = new ArrayList<>();
        for (int i = 0; i < teamCount; i++) {
            buckets.add(new ArrayList<>());
        }

        for (int i = 0; i < shuffled.size(); i++) {
            buckets.get(i % teamCount).add(shuffled.get(i));
        }

        List<TeamDto> teams = new ArrayList<>();
        for (int i = 0; i < buckets.size(); i++) {
            teams.add(new TeamDto("Team " + (i + 1), buckets.get(i)));
        }

        return teams;
    }
}
