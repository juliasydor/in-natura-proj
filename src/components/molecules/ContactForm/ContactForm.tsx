"use client";

import { LoaderCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/atoms/Button";
import { Checkbox } from "@/components/atoms/Checkbox";
import { FieldError } from "@/components/atoms/FieldError";
import { Input } from "@/components/atoms/Input";
import { Select } from "@/components/atoms/Select";
import { Text } from "@/components/atoms/Text";
import { Textarea } from "@/components/atoms/Textarea";
import { FormField } from "@/components/molecules/FormField";
import { contactSubjects } from "@/content/contact";
import { submitLead } from "@/lib/leads/submitLead";
import type { ContactForm as Values } from "@/lib/schemas";
import { contactResolver, preloadValidation } from "@/lib/validation";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<Values>({
    resolver: contactResolver,
    defaultValues: { name: "", email: "", phone: "", company: "", message: "", consent: false },
  });
  // Registrados aqui, na ordem da tela: é essa ordem que decide qual erro recebe o foco.
  const fields = {
    name: register("name"),
    email: register("email"),
    phone: register("phone"),
    company: register("company"),
    subject: register("subject"),
    message: register("message"),
    consent: register("consent"),
  };
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (isSubmitSuccessful) successRef.current?.focus();
  }, [isSubmitSuccessful]);

  if (isSubmitSuccessful) {
    return (
      <div className="flex min-h-80 flex-col items-start justify-center rounded-3xl bg-green-50 p-8 sm:p-12">
        <h3
          ref={successRef}
          tabIndex={-1}
          className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.35rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-green-900 outline-none"
        >
          Recebemos sua mensagem.
        </h3>
        <Text size="lg" className="mt-3">
          Nosso time vai entrar em contato pelo e-mail ou telefone informado.
        </Text>
        <Button variant="outline" className="mt-7" onClick={() => reset()}>
          Escrever outra mensagem
        </Button>
      </div>
    );
  }

  const send = async (contact: Values) => {
    try {
      await submitLead({ source: "contato", contact });
    } catch {
      setError("root", {
        message: "A mensagem não foi enviada. Confira sua conexão e tente de novo.",
      });
    }
  };

  return (
    <form
      noValidate
      onFocus={preloadValidation}
      onSubmit={handleSubmit(send)}
      className="grid gap-5 sm:grid-cols-2"
    >
      <FormField label="Nome" error={errors.name?.message}>
        {(control) => <Input {...control} autoComplete="name" {...fields.name} />}
      </FormField>
      <FormField label="E-mail" error={errors.email?.message}>
        {(control) => <Input {...control} type="email" autoComplete="email" {...fields.email} />}
      </FormField>
      <FormField label="Telefone" error={errors.phone?.message}>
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
      <FormField label="Empresa" optional>
        {(control) => <Input {...control} autoComplete="organization" {...fields.company} />}
      </FormField>
      <FormField label="Assunto" error={errors.subject?.message} className="sm:col-span-2">
        {(control) => (
          <Select {...control} defaultValue="" {...fields.subject}>
            <option value="" disabled>
              Escolha um assunto
            </option>
            {contactSubjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </Select>
        )}
      </FormField>
      <FormField label="Mensagem" error={errors.message?.message} className="sm:col-span-2">
        {(control) => <Textarea {...control} rows={5} {...fields.message} />}
      </FormField>
      <div className="sm:col-span-2">
        <Checkbox
          label="Autorizo a In Natura a usar estes dados para responder à minha mensagem."
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "contato-consentimento-erro" : undefined}
          className="py-1"
          {...fields.consent}
        />
        <FieldError id="contato-consentimento-erro" message={errors.consent?.message} />
      </div>
      <div className="sm:col-span-2">
        <FieldError id="contato-envio-erro" message={errors.root?.message} />
        <Button
          variant="primary"
          size="lg"
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full sm:w-auto"
        >
          {isSubmitting && <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />}
          {isSubmitting ? "Enviando mensagem" : "Enviar mensagem"}
        </Button>
      </div>
    </form>
  );
}
