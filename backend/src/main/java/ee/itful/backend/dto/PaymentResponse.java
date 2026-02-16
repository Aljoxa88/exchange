package ee.itful.backend.dto;

import ee.itful.backend.domain.SupportedCurrency;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentResponse {

    private Long id;
    private OffsetDateTime createdAt;
    private String recipient;
    private String iban;
    private BigDecimal amount;
    private SupportedCurrency currency;
    private String currencySymbol;
    private BigDecimal fee;
    private BigDecimal totalAmount;
}
