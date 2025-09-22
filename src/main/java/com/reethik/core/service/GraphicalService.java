package com.reethik.core.service;

import com.reethik.core.dto.ChartResponse;
import java.util.List;

public interface GraphicalService {
    ChartResponse prepareChartData(List<String> reviews);
}
