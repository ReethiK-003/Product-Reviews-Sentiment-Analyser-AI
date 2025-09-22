package com.reethik.core.controller;

import com.reethik.core.dto.*;
import com.reethik.core.model.Review;
import com.reethik.core.service.ReviewsService;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/reviews")
@CrossOrigin
public class ReviewsController {

    private final ReviewsService reviewsService;

    public ReviewsController(ReviewsService reviewsService) {
        this.reviewsService = reviewsService;
    }

    @PostMapping("/create-review")
    public ResponseEntity<Review> createReview(@RequestBody CreateReviewRequest request) {
        Review newReview = reviewsService.createAndAnalyzeReview(request);
        return new ResponseEntity<>(newReview, HttpStatus.CREATED);
    }

    @GetMapping("/get-all-reviews")
    public ResponseEntity<Page<Review>> getAllReviews(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String sortBy,
            @RequestParam(defaultValue = "asc") String sortDirection,
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate) {

        ReviewsFilterRequest request = new ReviewsFilterRequest(page, size, sortBy, sortDirection, startDate, endDate);
        Page<Review> reviewList = reviewsService.getAllReviews(request);
        return new ResponseEntity<>(reviewList, HttpStatus.OK);
    }

    @PostMapping("/get-score")
    public ResponseEntity<ReviewResponse> getSentimentScore(@RequestBody ReviewRequest request) {
        ReviewResponse response = reviewsService.getSentimentScore(request.getReviews());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/graphical")
    public ResponseEntity<ChartResponse> getGraphicalData(@RequestBody ChartRequest request) {
        ChartResponse response = reviewsService.getGraphicalData(request.getReviews());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/clear-reviews")
    public ResponseEntity<String> clearReviews() {
        reviewsService.clearAllReviews();
        return ResponseEntity.ok("All reviews have been cleared from Redis.");
    }
}
