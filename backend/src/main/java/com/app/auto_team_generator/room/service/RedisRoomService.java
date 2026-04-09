package com.app.auto_team_generator.room.service;

import java.util.List;
import org.springframework.data.redis.core.ReactiveRedisTemplate;
import org.springframework.stereotype.Service;

@Service
public class RedisRoomService {

    private final ReactiveRedisTemplate<String, String> redisTemplate;

    public RedisRoomService(ReactiveRedisTemplate<String, String> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    private String key(String joinCode) {
        return "room:participants:" + joinCode;
    }

    public void addParticipant(String joinCode, String nickname) {
        redisTemplate.opsForSet().add(key(joinCode), nickname).block();
    }

    public void removeParticipant(String joinCode, String nickname) {
        redisTemplate.opsForSet().remove(key(joinCode), nickname).block();
    }

    public List<String> getParticipants(String joinCode) {
        return redisTemplate.opsForSet()
                .members(key(joinCode))
                .collectList()
                .block();
    }

    public void clearRoom(String joinCode) {
        redisTemplate.delete(key(joinCode)).block();
    }
}
