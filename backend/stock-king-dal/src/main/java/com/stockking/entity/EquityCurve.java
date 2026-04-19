package com.stockking.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@TableName("equity_curve")
public class EquityCurve {
    @TableId(type = IdType.AUTO)
    private Long id;

    @TableField("record_date")
    private LocalDate recordDate;

    @TableField("equity_value")
    private BigDecimal equityValue;

    @TableField("backtest_id")
    private Long backtestId;

    @TableField("created_at")
    private LocalDateTime createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public LocalDate getRecordDate() { return recordDate; }
    public void setRecordDate(LocalDate recordDate) { this.recordDate = recordDate; }

    public BigDecimal getEquityValue() { return equityValue; }
    public void setEquityValue(BigDecimal equityValue) { this.equityValue = equityValue; }

    public Long getBacktestId() { return backtestId; }
    public void setBacktestId(Long backtestId) { this.backtestId = backtestId; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
