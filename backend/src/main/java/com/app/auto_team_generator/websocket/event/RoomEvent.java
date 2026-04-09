package com.app.auto_team_generator.websocket.event;

import com.app.auto_team_generator.room.dto.RoomResponse;

public class RoomEvent {

    private String type;
    private RoomResponse room;

    public RoomEvent() {
    }

    public RoomEvent(String type, RoomResponse room) {
        this.type = type;
        this.room = room;
    }

    public String getType() {
        return type;
    }

    public RoomResponse getRoom() {
        return room;
    }

    public void setType(String type) {
        this.type = type;
    }

    public void setRoom(RoomResponse room) {
        this.room = room;
    }
}
