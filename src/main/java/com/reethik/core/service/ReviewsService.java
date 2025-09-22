package com.reethik.core.service;

import com.reethik.core.dto.ChartResponse;
import com.reethik.core.dto.CreateReviewRequest;
import com.reethik.core.dto.ReviewResponse;
import com.reethik.core.dto.ReviewsFilterRequest;
import com.reethik.core.model.Review;
import org.springframework.data.domain.Page;

import java.util.List;

public interface ReviewsService {
    Review createAndAnalyzeReview(CreateReviewRequest request);

    Page<Review> getAllReviews(ReviewsFilterRequest request);

    ReviewResponse getSentimentScore(List<String> reviews);

    ChartResponse getGraphicalData(List<String> reviews);

    void clearAllReviews();
}
