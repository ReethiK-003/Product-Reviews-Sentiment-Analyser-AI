package com.reethik.core.service.implementation;

import com.reethik.core.dto.ChartResponse;
import com.reethik.core.service.GraphicalService;
import edu.stanford.nlp.ling.CoreAnnotations;
import edu.stanford.nlp.pipeline.StanfordCoreNLP;
import edu.stanford.nlp.sentiment.SentimentCoreAnnotations;
import edu.stanford.nlp.util.CoreMap;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

@Service
public class GraphicalServiceImpl implements GraphicalService {

    private final StanfordCoreNLP pipeline;

    public GraphicalServiceImpl() {
        Properties props = new Properties();
        props.setProperty("annotators", "tokenize, ssplit, parse, sentiment");
        this.pipeline = new StanfordCoreNLP(props);
    }

    @Override
    public ChartResponse prepareChartData(List<String> reviews) {
        Map<String, Integer> sentimentCounts = new HashMap<>();
        sentimentCounts.put("Very Negative", 0);
        sentimentCounts.put("Negative", 0);
        sentimentCounts.put("Neutral", 0);
        sentimentCounts.put("Positive", 0);
        sentimentCounts.put("Very Positive", 0);

        for (String reviewText : reviews) {
            String sentimentLabel = getSentimentLabel(reviewText);
            sentimentCounts.put(sentimentLabel, sentimentCounts.get(sentimentLabel) + 1);
        }

        return new ChartResponse(sentimentCounts);
    }

    private String getSentimentLabel(String text) {
        edu.stanford.nlp.pipeline.Annotation annotation = pipeline.process(text);
        String sentiment = "Neutral";
        int sentenceCount = 0;

        for (CoreMap sentence : annotation.get(CoreAnnotations.SentencesAnnotation.class)) {
            sentiment = sentence.get(SentimentCoreAnnotations.SentimentClass.class);
            sentenceCount++;
        }

        return switch (sentiment) {
            case "Very negative" -> "Very Negative";
            case "Negative" -> "Negative";
            case "Positive" -> "Positive";
            case "Very positive" -> "Very Positive";
            default -> "Neutral";
        };
    }
}
