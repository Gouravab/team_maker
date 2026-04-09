package com.app.auto_team_generator.websocket.controller;

import com.app.auto_team_generator.room.dto.RoomResponse;
import com.app.auto_team_generator.websocket.event.RoomEvent;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class RoomWebSocketController {

    private final SimpMessagingTemplate messagingTemplate;

    public RoomWebSocketController(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    public void publishRoomUpdate(RoomResponse response) {
        messagingTemplate.convertAndSend("/topic/room/" + response.getJoinCode(),
                new RoomEvent("ROOM_UPDATED", response));
    }

    @MessageMapping("/room/{joinCode}/event")
    public void receiveClientEvent(@DestinationVariable String joinCode, RoomEvent event) {
        messagingTemplate.convertAndSend("/topic/room/" + joinCode, event);
    }
}
