package com.reethik.core;

import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ExecuterService {

    public Map<String, Integer> reviewSample() {
        List<String> reviews = new ArrayList<>();
        try (BufferedReader reader = new BufferedReader(new FileReader("/home/reethik/Project/AI/Text Sentiment Analysis/src/main/resources/reviews_sample.txt"))) {
            String line;
            while ((line = reader.readLine()) != null) {
                reviews.add(line);
            }
        } catch (IOException e) {
            e.printStackTrace();
        }

        Map<String, Integer> counts = new HashMap<>();
        counts.put("Positive", 0);
        counts.put("Negative", 0);
        counts.put("Neutral", 0);

        for (String review : reviews) {
            String sentiment = SentimentAnalyzer.analyzeSentiment(review);
            counts.put(sentiment, counts.get(sentiment) + 1);
        }
        return counts;

    }
}
