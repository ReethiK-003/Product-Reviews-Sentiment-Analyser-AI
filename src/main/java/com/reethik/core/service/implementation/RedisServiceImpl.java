package com.reethik.core.service.implementation;

import com.reethik.core.dto.ReviewsFilterRequest;
import com.reethik.core.exception.InvalidInputException;
import com.reethik.core.model.Review;
import com.reethik.core.service.RedisService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RedisServiceImpl implements RedisService {

    private final RedisTemplate<String, Object> redisTemplate;
    private final static String HASH_KEY = "reviews";


    public RedisServiceImpl(RedisTemplate<String, Object> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    @Override
    public Review saveReview(Review review) {
        // Simple way to generate an ID, in a real app you'd use a better approach
        review.setId(String.valueOf(System.currentTimeMillis()));
        redisTemplate.opsForHash().put(HASH_KEY, review.getId(), review);
        return review;
    }
    @Override
    public Page<Review> getAllReviewsPage(ReviewsFilterRequest request) {
        List<Review> allReviews = redisTemplate.opsForHash().values(HASH_KEY)
                .stream()
                .map(obj -> ((Review) obj))
                .collect(Collectors.toList());

        // 1. Apply filters (if needed)
        List<Review> filteredReviews = allReviews;
//  Uncomment and fix date filtering when needed

        // 2. Sort the reviews
        if (request.getSortBy() != null) {
            Comparator<Review> comparator = switch (request.getSortBy()) {
                case "reviewText" -> Comparator.comparing(Review::getReviewText);
                case "sentimentScore" -> Comparator.comparingDouble(Review::getScore);
//          case "creationDate" -> Comparator.comparing(Review::getCreationDate);
                default -> throw new InvalidInputException("Invalid sort field: " + request.getSortBy());
            };
            if ("desc".equalsIgnoreCase(request.getSortDirection())) {
                comparator = comparator.reversed();
            }
            filteredReviews.sort(comparator);
        }

        // 3. Paginate correctly
        int page = request.getPage()-1;
        int size = request.getSize();
        int start = page * size;
        int end = Math.min(start + size, filteredReviews.size());

        List<Review> pageContent = (start < filteredReviews.size())
                ? filteredReviews.subList(start, end)
                : new ArrayList<>();

        Pageable pageable = PageRequest.of(page, size);
        return new PageImpl<>(pageContent, pageable, filteredReviews.size());
    }

    //    @Override
    public List<String> getAllReviews() {
        return redisTemplate.opsForHash().values(HASH_KEY)
                .stream()
                .map(obj -> ((Review) obj).getReviewText())
                .collect(Collectors.toList());
    }

    @Override
    public void clearAllReviews() {
        redisTemplate.delete(HASH_KEY);
    }
}
