package com.stockking.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@TableName("trade_rule")
public class TradeRule {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String ruleName;
    private String ruleType;
    private String ruleExpression;
    private String description;
    private Integer weight;
    private Integer enabled;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}