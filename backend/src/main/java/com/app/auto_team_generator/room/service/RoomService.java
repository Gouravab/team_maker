package com.app.auto_team_generator.room.service;

import com.app.auto_team_generator.exception.NotFoundException;
import com.app.auto_team_generator.exception.RoomException;
import com.app.auto_team_generator.room.dto.CreateRoomRequest;
import com.app.auto_team_generator.room.dto.JoinRoomRequest;
import com.app.auto_team_generator.room.dto.RoomResponse;
import com.app.auto_team_generator.room.entity.Room;
import com.app.auto_team_generator.room.entity.RoomStatus;
import com.app.auto_team_generator.room.mapper.RoomMapper;
import com.app.auto_team_generator.room.repository.RoomRepository;
import com.app.auto_team_generator.team.service.TeamAllocationService;
import com.app.auto_team_generator.websocket.controller.RoomWebSocketController;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RoomService {

    private final RoomRepository roomRepository;
    private final TeamAllocationService teamAllocationService;
    private final RedisRoomService redisRoomService;
    private final RoomWebSocketController roomWebSocketController;

    public RoomService(RoomRepository roomRepository,
                       TeamAllocationService teamAllocationService,
                       RedisRoomService redisRoomService,
                       RoomWebSocketController roomWebSocketController) {
        this.roomRepository = roomRepository;
        this.teamAllocationService = teamAllocationService;
        this.redisRoomService = redisRoomService;
        this.roomWebSocketController = roomWebSocketController;
    }

    @Transactional
    public RoomResponse createRoom(CreateRoomRequest request) {
        String joinCode = generateJoinCode();
        Room room = new Room(request.getName(), joinCode, request.getMaxParticipants());
        roomRepository.save(room);
        return RoomMapper.toResponse(room);
    }

    @Transactional
    public RoomResponse joinRoom(String joinCode, JoinRoomRequest request) {
        Room room = roomRepository.findByJoinCode(joinCode)
                .orElseThrow(() -> new NotFoundException("Room not found"));

        if (room.getStatus() != RoomStatus.OPEN) {
            throw new RoomException("Room is closed");
        }

        if (room.getParticipants().contains(request.getNickname())) {
            throw new RoomException("Nickname already in use");
        }

        if (room.getParticipants().size() >= room.getMaxParticipants()) {
            throw new RoomException("Room is full");
        }

        room.addParticipant(request.getNickname());
        roomRepository.save(room);
        redisRoomService.addParticipant(joinCode, request.getNickname());

        RoomResponse response = RoomMapper.toResponse(room);
        roomWebSocketController.publishRoomUpdate(response);
        return response;
    }

    @Transactional(readOnly = true)
    public RoomResponse findRoom(String joinCode) {
        Room room = roomRepository.findByJoinCode(joinCode)
                .orElseThrow(() -> new NotFoundException("Room not found"));
        return RoomMapper.toResponse(room);
    }

    @Transactional
    public RoomResponse generateTeams(String joinCode, int teamCount) {
        Room room = roomRepository.findByJoinCode(joinCode)
                .orElseThrow(() -> new NotFoundException("Room not found"));

        if (room.getParticipants().size() < 2) {
            throw new RoomException("Need at least 2 participants to build teams");
        }

        List<String> participants = room.getParticipants();
        var teams = teamAllocationService.allocate(participants, Math.min(teamCount, participants.size()));

        List<String> teamDefinitions = teams.stream()
                .map(team -> team.getName() + "|" + String.join(",", team.getMembers()))
                .toList();

        room.setTeamDefinitions(teamDefinitions);
        room.setStatus(RoomStatus.CLOSED);
        roomRepository.save(room);

        RoomResponse response = RoomMapper.toResponse(room);
        roomWebSocketController.publishRoomUpdate(response);
        return response;
    }

    @Transactional(readOnly = true)
    public List<Room> findOpenRooms() {
        return roomRepository.findByStatus(RoomStatus.OPEN);
    }

    private String generateJoinCode() {
        return UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
