package com.app.auto_team_generator.room.repository;

import com.app.auto_team_generator.room.entity.Room;
import com.app.auto_team_generator.room.entity.RoomStatus;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoomRepository extends JpaRepository<Room, UUID> {

    Optional<Room> findByJoinCode(String joinCode);

    List<Room> findByStatus(RoomStatus status);
}
