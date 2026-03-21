package com.stockking.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@TableName("trade_record")
public class TradeRecord {
    @TableId(type = IdType.AUTO)
    private Long id;
    private LocalDate tradeDate;
    private String stockCode;
    private String stockName;
    private String direction;
    private Integer quantity;
    private BigDecimal price;
    private BigDecimal amount;
    private BigDecimal fee;
    private LocalDateTime createTime;
}