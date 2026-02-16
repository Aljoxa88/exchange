package ee.itful.backend.service;

import ee.itful.backend.domain.SupportedCurrency;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class FeeCalculator {

    private static final BigDecimal MINIMUM_FEE = new BigDecimal("5.00");
    private static final BigDecimal PERCENTAGE_FEE_RATE = new BigDecimal("0.01");
    private static final int SCALE = 2;
    private static final RoundingMode ROUNDING_MODE = RoundingMode.HALF_UP;

    public BigDecimal calculateFee(BigDecimal amount, SupportedCurrency currency) {
        return switch (currency) {
            case EUR -> BigDecimal.ZERO;
            default -> calculateNonEuroFee(amount);
        };
    }

    private BigDecimal calculateNonEuroFee(BigDecimal amount) {
        BigDecimal percentageFee = amount.multiply(PERCENTAGE_FEE_RATE)
                .setScale(SCALE, ROUNDING_MODE);

        return percentageFee.compareTo(MINIMUM_FEE) >= 0 ? percentageFee : MINIMUM_FEE;
    }
}
