import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  Modal,
  Pressable,
  Platform,
} from 'react-native';
import { Controller } from 'react-hook-form';
import { colors } from '@core/theme';
import {
  SUPPORTED_CURRENCIES,
  CURRENCY_NAMES,
  PAYMENT_METHODS,
  PAYMENT_METHOD_LABELS,
  type CreatePayInTransformed,
} from '@features/payin/validation/createPayInSchema';
import {
  usePayInForm,
  stripAmountFormatting,
  formatAmountDisplay,
} from '@features/payin/presentation/hooks/usePayInForm';
import { formStyles, selectorStyles } from './PayInForm.styles';

interface PayInFormProps {
  onSubmit: (data: CreatePayInTransformed) => void;
  isSubmitting: boolean;
}

export function PayInForm({ onSubmit, isSubmitting }: PayInFormProps) {
  const { control, handleSubmit, errors, handleSubmitWithReset } =
    usePayInForm(onSubmit);

  return (
    <KeyboardAvoidingView
      style={formStyles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={80}>
      <ScrollView
        style={formStyles.flex}
        contentContainerStyle={formStyles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        <Field label="Amount *" error={errors.amount?.message}>
          <Controller
            control={control}
            name="amount"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[formStyles.input, errors.amount && formStyles.inputError]}
                placeholder="0.00"
                placeholderTextColor={colors.neutral400}
                keyboardType="decimal-pad"
                onBlur={onBlur}
                onChangeText={text => onChange(stripAmountFormatting(text))}
                value={formatAmountDisplay(value)}
              />
            )}
          />
        </Field>

        <Field label="Currency *" error={errors.currency?.message}>
          <Controller
            control={control}
            name="currency"
            render={({ field: { onChange, value } }) => (
              <CurrencySelector
                value={value}
                onChange={onChange}
                hasError={!!errors.currency}
              />
            )}
          />
        </Field>

        <Field label="Payment Method *" error={errors.payment_method?.message}>
          <Controller
            control={control}
            name="payment_method"
            render={({ field: { onChange, value } }) => (
              <OptionSelector
                value={value}
                onChange={onChange}
                options={PAYMENT_METHODS}
                labels={PAYMENT_METHOD_LABELS}
                hasError={!!errors.payment_method}
              />
            )}
          />
        </Field>

        <Field label="Description *" error={errors.description?.message}>
          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[
                  formStyles.input,
                  formStyles.inputMultiline,
                  errors.description && formStyles.inputError,
                ]}
                placeholder="What is this payment for?"
                placeholderTextColor={colors.neutral400}
                multiline
                numberOfLines={2}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
        </Field>

        <Field label="Payer Name *" error={errors.payer_name?.message}>
          <Controller
            control={control}
            name="payer_name"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[formStyles.input, errors.payer_name && formStyles.inputError]}
                placeholder="Full name"
                placeholderTextColor={colors.neutral400}
                autoCapitalize="words"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
        </Field>

        <Field label="Payer Email *" error={errors.payer_email?.message}>
          <Controller
            control={control}
            name="payer_email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[formStyles.input, errors.payer_email && formStyles.inputError]}
                placeholder="payer@example.com"
                placeholderTextColor={colors.neutral400}
                keyboardType="email-address"
                autoCapitalize="none"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
        </Field>

        <Field label="Reference ID *" error={errors.reference_id?.message}>
          <Controller
            control={control}
            name="reference_id"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[
                  formStyles.input,
                  errors.reference_id && formStyles.inputError,
                ]}
                placeholder="e.g. order-2024-001"
                placeholderTextColor={colors.neutral400}
                autoCapitalize="none"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
        </Field>

        <TouchableOpacity
          style={[formStyles.submitButton, isSubmitting && formStyles.submitDisabled]}
          onPress={handleSubmit(handleSubmitWithReset)}
          disabled={isSubmitting}
          activeOpacity={0.8}>
          {isSubmitting ? (
            <ActivityIndicator color={colors.white} size="small" />
          ) : (
            <Text style={formStyles.submitLabel}>Create PayIn</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

interface OptionSelectorProps<T extends string> {
  value: T;
  onChange: (val: T) => void;
  options: readonly T[];
  labels: Record<T, string>;
  title?: string;
  hasError: boolean;
}

function OptionSelector<T extends string>({
  value,
  onChange,
  options,
  labels,
  title = 'Select an option',
  hasError,
}: OptionSelectorProps<T>) {
  const [open, setOpen] = useState(false);

  function select(option: T) {
    onChange(option);
    setOpen(false);
  }

  return (
    <>
      <TouchableOpacity
        style={[selectorStyles.trigger, hasError && selectorStyles.triggerError]}
        onPress={() => setOpen(true)}
        activeOpacity={0.7}>
        <Text style={selectorStyles.triggerValue}>{labels[value]}</Text>
        <Text style={selectorStyles.chevron}>›</Text>
      </TouchableOpacity>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}>
        <Pressable style={selectorStyles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={selectorStyles.sheet} onPress={() => {}}>
            <View style={selectorStyles.sheetHeader}>
              <Text style={selectorStyles.sheetTitle}>{title}</Text>
              <TouchableOpacity onPress={() => setOpen(false)}>
                <Text style={selectorStyles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            {options.map(option => (
              <TouchableOpacity
                key={option}
                style={[
                  selectorStyles.option,
                  value === option && selectorStyles.optionSelected,
                ]}
                onPress={() => select(option)}
                activeOpacity={0.6}>
                <Text
                  style={[
                    selectorStyles.optionLabel,
                    value === option && selectorStyles.optionLabelSelected,
                  ]}>
                  {labels[option]}
                </Text>
                {value === option ? (
                  <Text style={selectorStyles.checkmark}>✓</Text>
                ) : null}
              </TouchableOpacity>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function CurrencySelector({
  value,
  onChange,
  hasError,
}: {
  value: string;
  onChange: (val: string) => void;
  hasError: boolean;
}) {
  return (
    <OptionSelector
      value={value}
      onChange={onChange}
      options={SUPPORTED_CURRENCIES}
      labels={CURRENCY_NAMES}
      title="Select currency"
      hasError={hasError}
    />
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <View style={formStyles.field}>
      <Text style={formStyles.label}>{label}</Text>
      {children}
      {error ? <Text style={formStyles.errorText}>{error}</Text> : null}
    </View>
  );
}
