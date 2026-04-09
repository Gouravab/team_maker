package com.app.auto_team_generator.scheduler;

import com.app.auto_team_generator.room.entity.Room;
import com.app.auto_team_generator.room.service.RoomService;
import java.time.Instant;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class RoomTimerScheduler {

    private final RoomService roomService;

    public RoomTimerScheduler(RoomService roomService) {
        this.roomService = roomService;
    }

    @Scheduled(fixedDelayString = "30000")
    public void pollOpenRooms() {
        for (Room room : roomService.findOpenRooms()) {
            if (room.getParticipants().size() < 2) {
                continue;
            }

            if (room.getCreatedAt().plusSeconds(120).isBefore(Instant.now())) {
                try {
                    roomService.generateTeams(room.getJoinCode(), 2);
                } catch (Exception ignored) {
                }
            }
        }
    }
}
