package ee.itful.backend.dto;

import ee.itful.backend.domain.SupportedCurrency;
import ee.itful.backend.validation.ValidIBAN;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Builder;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
public class CreatePaymentRequest {

    @NotBlank(message = "error.general.notBlank")
    private String recipient;

    @ValidIBAN(message = "error.createPaymentRequest.recipientIban")
    private String recipientIban;

    @NotNull(message = "error.general.notNull")
    @DecimalMin(value = "0.01", message = "error.createPaymentRequest.amount.min")
    private BigDecimal amount;

    @NotNull(message = "error.general.notNull")

    private SupportedCurrency currency;
}
