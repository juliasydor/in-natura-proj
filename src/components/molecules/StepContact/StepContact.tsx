"use client";

import { useFormContext } from "react-hook-form";
import { Checkbox } from "@/components/atoms/Checkbox";
import { FieldError } from "@/components/atoms/FieldError";
import { Input } from "@/components/atoms/Input";
import { Textarea } from "@/components/atoms/Textarea";
import { FormField } from "@/components/molecules/FormField";
import { StepActions } from "@/components/molecules/StepActions";
import type { LeadContact } from "@/lib/schemas";
import { preloadValidation } from "@/lib/validation";
import { useSimulator } from "@/store/simulator";

export function StepContact() {
  const goTo = useSimulator((state) => state.goTo);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useFormContext<LeadContact>();
  // Registrados aqui, na ordem da tela: é essa ordem que decide qual erro recebe o foco.
  const fields = {
    name: register("name"),
    company: register("company"),
    email: register("email"),
    phone: register("phone"),
    message: register("message"),
    consent: register("consent"),
  };

  return (
    <form noValidate onFocus={preloadValidation} onSubmit={handleSubmit(() => goTo(5))}>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Nome" error={errors.name?.message}>
          {(control) => <Input {...control} autoComplete="name" {...fields.name} />}
        </FormField>
        <FormField label="Empresa" error={errors.company?.message}>
          {(control) => <Input {...control} autoComplete="organization" {...fields.company} />}
        </FormField>
        <FormField label="E-mail" error={errors.email?.message}>
          {(control) => <Input {...control} type="email" autoComplete="email" {...fields.email} />}
        </FormField>
        <FormField label="Telefone ou WhatsApp" error={errors.phone?.message}>
          {(control) => (
            <Input
              {...control}
              type="tel"
              autoComplete="tel"
              placeholder="(41) 99999-9999"
              {...fields.phone}
            />
          )}
        </FormField>
        <FormField label="Mensagem" optional className="sm:col-span-2">
          {(control) => <Textarea {...control} rows={3} {...fields.message} />}
        </FormField>
      </div>
      <Checkbox
        label="Autorizo a In Natura a usar estes dados para responder à minha solicitação."
        aria-invalid={Boolean(errors.consent)}
        aria-describedby={errors.consent ? "simulador-consentimento-erro" : undefined}
        className="mt-5 py-1"
        {...fields.consent}
      />
      <FieldError id="simulador-consentimento-erro" message={errors.consent?.message} />
      <StepActions onBack={() => goTo(3)} nextLabel="Ver resumo" />
    </form>
  );
}
