package com.app.auto_team_generator.room.controller;

import com.app.auto_team_generator.common.constants.ApiPaths;
import com.app.auto_team_generator.room.dto.CreateRoomRequest;
import com.app.auto_team_generator.room.dto.JoinRoomRequest;
import com.app.auto_team_generator.room.dto.RoomResponse;
import com.app.auto_team_generator.room.service.RoomService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(ApiPaths.ROOMS)
public class RoomController {

    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public RoomResponse createRoom(@Valid @RequestBody CreateRoomRequest request) {
        return roomService.createRoom(request);
    }

    @PostMapping("/{joinCode}/join")
    public RoomResponse joinRoom(@PathVariable String joinCode,
                                 @Valid @RequestBody JoinRoomRequest request) {
        return roomService.joinRoom(joinCode, request);
    }

    @GetMapping("/{joinCode}")
    public RoomResponse getRoom(@PathVariable String joinCode) {
        return roomService.findRoom(joinCode);
    }

    @PostMapping("/{joinCode}/teams")
    public RoomResponse generateTeams(@PathVariable String joinCode,
                                      @RequestParam(defaultValue = "2") int teamCount) {
        return roomService.generateTeams(joinCode, teamCount);
    }
}
