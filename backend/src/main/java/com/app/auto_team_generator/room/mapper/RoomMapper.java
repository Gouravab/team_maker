package com.app.auto_team_generator.room.mapper;

import com.app.auto_team_generator.room.dto.RoomResponse;
import com.app.auto_team_generator.room.dto.TeamDto;
import com.app.auto_team_generator.room.entity.Room;
import java.util.List;
import java.util.stream.Collectors;

public final class RoomMapper {

    private RoomMapper() {
    }

    public static RoomResponse toResponse(Room room) {
        List<TeamDto> teams = room.getTeamDefinitions().stream()
                .map(def -> {
                    String[] parts = def.split("\\|", 2);
                    String name = parts[0];
                    List<String> members = parts.length > 1 && !parts[1].isBlank()
                            ? List.of(parts[1].split(","))
                            : List.of();
                    return new TeamDto(name, members);
                })
                .collect(Collectors.toList());

        return new RoomResponse(
                room.getJoinCode(),
                room.getName(),
                room.getMaxParticipants(),
                room.getStatus(),
                room.getParticipants(),
                teams,
                room.getCreatedAt()
        );
    }
}
