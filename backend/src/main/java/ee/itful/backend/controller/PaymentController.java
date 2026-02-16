package ee.itful.backend.controller;

import ee.itful.backend.domain.SupportedCurrency;
import ee.itful.backend.dto.CreatePaymentRequest;
import ee.itful.backend.dto.CurrencyInfo;
import ee.itful.backend.dto.PageRequestDto;
import ee.itful.backend.dto.PaymentResponse;
import ee.itful.backend.mapper.PaymentMapper;
import ee.itful.backend.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping
    public ResponseEntity<PaymentResponse> createPayment(@Valid @RequestBody CreatePaymentRequest request) {
        var paymentEntity = paymentService.createPayment(
            request.getRecipient(),
            request.getRecipientIban(),
            request.getAmount(),
            request.getCurrency()
        );
        
        PaymentResponse response = PaymentMapper.toResponse(paymentEntity);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<Page<PaymentResponse>> getAllPayments(PageRequestDto pageRequest) {
        Page<PaymentResponse> payments = paymentService.getAllPayments(pageRequest.toPageable());
        return ResponseEntity.ok(payments);
    }

    @GetMapping("/calculate-fee")
    public ResponseEntity<BigDecimal> calculateFee(
            @RequestParam BigDecimal amount,
            @RequestParam SupportedCurrency currency) {
        
        BigDecimal fee = paymentService.calculateFee(amount, currency);
        return ResponseEntity.ok(fee);
    }

    @GetMapping("/supported-currencies")
    public ResponseEntity<List<CurrencyInfo>> getSupportedCurrencies() {
        List<CurrencyInfo> currencies = paymentService.getSupportedCurrencies();
        return ResponseEntity.ok(currencies);
    }
}
