package com.foodflow.service.impl;

import com.foodflow.entity.Rider;
import com.foodflow.mapper.RiderMapper;
import com.foodflow.service.RiderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RiderServiceImpl implements RiderService {
    private final RiderMapper riderMapper;

    @Override
    public List<Rider> listAll() {
        return riderMapper.selectList(null);
    }
}
