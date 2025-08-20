package com.reethik.core;

import edu.stanford.nlp.pipeline.*;
import java.util.*;

public class SentimentAnalyzer {

    private static StanfordCoreNLP pipeline;

    public static void init() {
        Properties props = new Properties();
        props.setProperty("annotators", "tokenize,ssplit,parse,sentiment");
        pipeline = new StanfordCoreNLP(props);
        System.out.println("Stanford CoreNLP initialized.");
    }

    public static String analyzeSentiment(String review) {
        CoreDocument document = new CoreDocument(review);
        pipeline.annotate(document);
        int scoreSum = 0;

        for (CoreSentence sentence : document.sentences()) {
            String sentiment = sentence.sentiment();
            scoreSum += sentimentScore(sentiment);
        }

        double avgScore = scoreSum / (double) document.sentences().size();

        return avgScore >= 2.5 ? "Positive" : avgScore < 2 ? "Negative" : "Neutral";
    }

    private static int sentimentScore(String sentiment) {
        return switch (sentiment) {
            case "Very negative" -> 0;
            case "Negative" -> 1;
            case "Neutral" -> 2;
            case "Positive" -> 3;
            case "Very positive" -> 4;
            default -> 2;
        };
    }
}
