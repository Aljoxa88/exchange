package ee.itful.backend.service;

import ee.itful.backend.domain.PaymentEntity;
import ee.itful.backend.domain.SupportedCurrency;
import ee.itful.backend.dto.CurrencyInfo;
import ee.itful.backend.dto.PaymentResponse;
import ee.itful.backend.mapper.PaymentMapper;
import ee.itful.backend.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final FeeCalculator feeCalculator;

    public PaymentEntity createPayment(
            String recipient,
            String recipientIban,
            BigDecimal amount,
            SupportedCurrency currency
    ) {
        String normalizedIban = recipientIban.trim().toUpperCase();

        BigDecimal fee = feeCalculator.calculateFee(amount, currency);

        PaymentEntity payment = PaymentEntity.builder()
                .recipient(recipient.trim())
                .recipientIban(normalizedIban)
                .amount(amount)
                .currency(currency)
                .fee(fee)
                .build();

        return paymentRepository.save(payment);
    }

    @Transactional(readOnly = true)
    public Page<PaymentResponse> getAllPayments(Pageable pageable) {
        return paymentRepository.findAll(pageable)
                .map(PaymentMapper::toResponse);
    }


    @Transactional(readOnly = true)
    public BigDecimal calculateFee(BigDecimal amount, SupportedCurrency currency) {
        return feeCalculator.calculateFee(amount, currency);
    }

    @Transactional(readOnly = true)
    public List<CurrencyInfo> getSupportedCurrencies() {
        return Arrays.stream(SupportedCurrency.values())
                .map(currency -> new CurrencyInfo(
                        currency.getCurrencyCode(),
                        currency.getSymbol(),
                        currency.getCurrency().getDisplayName()
                ))
                .collect(Collectors.toList());
    }
}
