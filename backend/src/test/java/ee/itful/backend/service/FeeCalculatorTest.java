package ee.itful.backend.service;

import ee.itful.backend.domain.SupportedCurrency;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;

class FeeCalculatorTest {

    private FeeCalculator feeCalculator;

    @BeforeEach
    void setUp() {
        feeCalculator = new FeeCalculator();
    }

    @Test
    void shouldReturnZeroFeeForEuro() {
        BigDecimal amount = new BigDecimal("1000.00");
        BigDecimal fee = feeCalculator.calculateFee(amount, SupportedCurrency.EUR);
        assertEquals(0, fee.compareTo(BigDecimal.ZERO));
    }

    @Test
    void shouldApplyMinimumFeeFor100USD() {
        BigDecimal amount = new BigDecimal("100.00");
        BigDecimal fee = feeCalculator.calculateFee(amount, SupportedCurrency.USD);
        assertEquals(new BigDecimal("5.00"), fee);
    }

    @Test
    void shouldApplyExactMinimumFeeAt500USD() {
        BigDecimal amount = new BigDecimal("500.00");
        BigDecimal fee = feeCalculator.calculateFee(amount, SupportedCurrency.USD);
        assertEquals(new BigDecimal("5.00"), fee);
    }

    @Test
    void shouldApplyPercentageFeeFor1000USD() {
        BigDecimal amount = new BigDecimal("1000.00");
        BigDecimal fee = feeCalculator.calculateFee(amount, SupportedCurrency.USD);
        assertEquals(new BigDecimal("10.00"), fee);
    }

    @Test
    void shouldApplyMinimumFeeFor499_99USD() {
        BigDecimal amount = new BigDecimal("499.99");
        BigDecimal fee = feeCalculator.calculateFee(amount, SupportedCurrency.USD);
        assertEquals(new BigDecimal("5.00"), fee);
    }

    @Test
    void shouldApplyMinimumFeeForGBP() {
        BigDecimal amount = new BigDecimal("100.00");
        BigDecimal fee = feeCalculator.calculateFee(amount, SupportedCurrency.GBP);
        assertEquals(new BigDecimal("5.00"), fee);
    }

    @Test
    void shouldApplyPercentageFeeForGBP() {
        BigDecimal amount = new BigDecimal("1000.00");
        BigDecimal fee = feeCalculator.calculateFee(amount, SupportedCurrency.GBP);
        assertEquals(new BigDecimal("10.00"), fee);
    }

    @Test
    void shouldApplyMinimumFeeForSmallAmount() {
        BigDecimal amount = new BigDecimal("1.00");
        BigDecimal fee = feeCalculator.calculateFee(amount, SupportedCurrency.USD);
        assertEquals(new BigDecimal("5.00"), fee);
    }

    @Test
    void shouldCalculateFeeForLargeAmount() {
        BigDecimal amount = new BigDecimal("100000.00");
        BigDecimal fee = feeCalculator.calculateFee(amount, SupportedCurrency.USD);
        assertEquals(new BigDecimal("1000.00"), fee);
    }

    @Test
    void shouldReturnZeroFeeForAnyEuroAmount() {
        BigDecimal amount = new BigDecimal("0.01");
        BigDecimal fee = feeCalculator.calculateFee(amount, SupportedCurrency.EUR);
        assertEquals(0, fee.compareTo(BigDecimal.ZERO));
    }
}
