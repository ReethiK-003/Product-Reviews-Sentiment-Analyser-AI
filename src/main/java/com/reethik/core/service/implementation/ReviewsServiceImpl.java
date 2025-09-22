package com.reethik.core.service.implementation;

import com.reethik.core.dto.*;
import com.reethik.core.exception.InvalidInputException;
import com.reethik.core.model.Review;
import com.reethik.core.service.GraphicalService;
import com.reethik.core.service.RedisService;
import com.reethik.core.service.ReviewsService;
import edu.stanford.nlp.ling.CoreAnnotations;
import edu.stanford.nlp.pipeline.StanfordCoreNLP;
import edu.stanford.nlp.sentiment.SentimentCoreAnnotations;
import edu.stanford.nlp.util.CoreMap;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Properties;
import java.util.stream.Collectors;

@Service
public class ReviewsServiceImpl implements ReviewsService {

    private final StanfordCoreNLP pipeline;
    private final RedisService redisService;
    private final GraphicalService graphicalService;

    public ReviewsServiceImpl(RedisService redisService, GraphicalService graphicalService) {
        this.redisService = redisService;
        this.graphicalService = graphicalService;
        Properties props = new Properties();
        props.setProperty("annotators", "tokenize, ssplit, parse, sentiment");
        this.pipeline = new StanfordCoreNLP(props);
    }

    @Override
    public Review createAndAnalyzeReview(CreateReviewRequest request) {
        if (request == null || request.getReviewText() == null || request.getReviewText().isBlank()) {
            throw new InvalidInputException("Review text cannot be empty.");
        }
        int score = analyzeSentiment(request.getReviewText());
        Review newReview = Review.builder()
                .reviewText(request.getReviewText())
                .score(score)
                .build();
        return redisService.saveReview(newReview);
    }

    @Override
    public Page<Review> getAllReviews(ReviewsFilterRequest request) {
        return redisService.getAllReviewsPage(request);
    }

    @Override
    public ReviewResponse getSentimentScore(List<String> reviews) {
        if (reviews == null || reviews.isEmpty()) {
            throw new InvalidInputException("Input list of reviews cannot be empty.");
        }
        List<AnalyzedReview> analyzedReviews = reviews.stream()
                .map(review -> new AnalyzedReview(review, analyzeSentiment(review)))
                .collect(Collectors.toList());
        return new ReviewResponse(analyzedReviews);
    }

    @Override
    public ChartResponse getGraphicalData(List<String> reviews) {
        if (reviews == null || reviews.isEmpty()) {
            throw new InvalidInputException("Input list of reviews cannot be empty.");
        }
        return graphicalService.prepareChartData(reviews);
    }

    @Override
    public void clearAllReviews() {
        redisService.clearAllReviews();
    }

    private int analyzeSentiment(String text) {
        edu.stanford.nlp.pipeline.Annotation annotation = pipeline.process(text);
        int totalScore = 0;
        int sentenceCount = 0;

        for (CoreMap sentence : annotation.get(CoreAnnotations.SentencesAnnotation.class)) {
            String sentiment = sentence.get(SentimentCoreAnnotations.SentimentClass.class);
            totalScore += switch (sentiment) {
//                case "Very negative" -> 0;
                case "Negative" -> 1;
                case "Neutral" -> 2;
                case "Positive" -> 3;
//                case "Very positive" -> 4;
                default -> 2; // Default to neutral
            };
            sentenceCount++;
        }

        if (sentenceCount > 0) {
            return Math.round((float) totalScore / sentenceCount);
        }
        return 2; // Default to neutral if no sentences are found
    }
}
