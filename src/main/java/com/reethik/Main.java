package com.reethik;

import com.reethik.core.ExecuterService;
import com.reethik.core.FXPieChart;
import com.reethik.core.FXBarGraph;
import com.reethik.core.SentimentAnalyzer;

public class Main {
    public static void main(String[] args) {
        System.out.println("Product Reviews Sentiment Analyser Execution Started.");

        SentimentAnalyzer.init();
        ExecuterService service = new ExecuterService();
        var result = service.reviewSample();
        System.out.println(result);

//        FXPieChart.launchChart(result);
        FXBarGraph.launchChart(result);

        System.out.println("Product Reviews Sentiment Analyser Execution Completed.");
    }
}