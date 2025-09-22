package com.reethik.core.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

@Configuration
public class RedisConfig {

    @Bean
    public RedisConnectionFactory redisConnectionFactory() {
        return new LettuceConnectionFactory();
    }

    @Bean
    public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory connectionFactory) {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(connectionFactory);

        // This will serialize the key as a String
        template.setKeySerializer(new StringRedisSerializer());
        // This will serialize the value (the Review object) as JSON
        template.setValueSerializer(new GenericJackson2JsonRedisSerializer());

        // This will serialize the hash key (review ID) as a String
        template.setHashKeySerializer(new StringRedisSerializer());
        // This will serialize the hash value (the Review object) as JSON
        template.setHashValueSerializer(new GenericJackson2JsonRedisSerializer());

        return template;
    }

}
