package ee.itful.backend.mapper;

import ee.itful.backend.domain.PaymentEntity;
import ee.itful.backend.dto.PaymentResponse;

public final class PaymentMapper {

    private PaymentMapper() {
    }

    public static PaymentResponse toResponse(PaymentEntity entity) {
        return PaymentResponse.builder()
                .id(entity.getId())
                .createdAt(entity.getCreatedAt())
                .recipient(entity.getRecipient())
                .iban(entity.getRecipientIban())
                .amount(entity.getAmount())
                .currency(entity.getCurrency())
                .currencySymbol(entity.getCurrency().getSymbol())
                .fee(entity.getFee())
                .totalAmount(entity.getTotalAmount())
                .build();
    }
}
