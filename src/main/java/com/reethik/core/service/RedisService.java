package com.reethik.core.service;

import com.reethik.core.dto.ReviewsFilterRequest;
import com.reethik.core.model.Review;
import org.springframework.data.domain.Page;

import java.util.List;

public interface RedisService {
    Review saveReview(Review review);
//    List<String> getAllReviews();
    Page<Review> getAllReviewsPage(ReviewsFilterRequest request);
    void clearAllReviews();
}
