CREATE TABLE payments
(
    id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    recipient      TEXT        NOT NULL
        CHECK (length(btrim(recipient)) > 0),
    recipient_iban TEXT        NOT NULL
        CHECK (
            length(recipient_iban) BETWEEN 15 AND 34
                AND recipient_iban ~ '^[A-Z0-9]+$'
) ,
    amount NUMERIC(19,2) NOT NULL
        CHECK (amount > 0),
    currency VARCHAR(3) NOT NULL
        CHECK (
            currency = upper(currency)
            AND currency ~ '^[A-Z]{3}$'
        ),

    fee NUMERIC(19,2) NOT NULL
        CHECK (fee >= 0)
);

CREATE INDEX idx_payments_created_at ON payments (created_at DESC);
CREATE INDEX idx_payments_recipient ON payments (recipient);
CREATE INDEX idx_payments_currency ON payments (currency);
