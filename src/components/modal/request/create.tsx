"use client"
import { useCreateRequest } from "@/src/hooks/request/useCreate";
import { useAuth } from "@/src/services/auth.guard";
import {   RequestCreateDATA, RequestProps } from "@/src/types/manytypes";
import { X } from "lucide-react";
import {  useFieldArray, useForm } from "react-hook-form";
import { RequestSummary } from "./requestSummary";
import { RequestItem } from "./requestItem";

type FormData = {
    request:RequestCreateDATA
}
export function ModalRequest({ onClose }: RequestProps) {
  const { user } = useAuth();

  const requestCreate = useCreateRequest(user.companyId);

  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
  } = useForm<FormData>({
    defaultValues: {
      request: {
        description: "",
        items: [
          {
            codigo: "",
            material: "",
            unit: "",
            quantity: 1,
            description: "",
          },
        ],
      },
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "request.items",
  });

  async function onSubmit(data: FormData) {
    await requestCreate.mutateAsync(data.request, {
      onSuccess: onClose,
    });
  }

  return (
    <main
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <section
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <header className="flex items-center justify-between border-b px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold">
              Nova Solicitação
            </h2>

            <p className="text-sm text-zinc-500">
              Adicione um ou mais materiais para solicitar.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-zinc-100"
          >
            <X size={20} />
          </button>
        </header>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 p-6"
        >
          {/* Descrição geral */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Justificativa Geral
            </label>

            <textarea
              rows={4}
              {...register("request.description")}
              className="w-full rounded-xl border px-4 py-3"
              placeholder="Descreva o motivo da solicitação..."
            />
          </div>

          {/* Lista de materiais */}
          <div className="space-y-5">
            {fields.map((field, index) => (
              <RequestItem
                key={field.id}
                index={index}
                register={register as any}
                watch={watch as any}
                setValue={setValue as any}
                remove={remove}
                canRemove={fields.length > 1}
              />
            ))}
          </div>

          {/* Botão adicionar */}
          <button
            type="button"
            onClick={() =>
              append({
                codigo: "",
                material: "",
                unit: "",
                quantity: 1,
                description: "",
              })
            }
            className="w-full rounded-xl border-2 border-dashed border-green-500 py-3 font-medium text-green-600 hover:bg-green-50"
          >
            + Adicionar Material
          </button>

          {/* Resumo */}
          <RequestSummary
            items={watch("request.items" as any)}
          />

          {/* Footer */}
          <footer className="flex justify-end gap-3 border-t pt-6">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border px-5 py-2.5"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={requestCreate.isPending}
              className="rounded-xl bg-green-600 px-5 py-2.5 text-white hover:bg-green-700 disabled:opacity-50"
            >
              {requestCreate.isPending
                ? "Enviando..."
                : "Enviar Solicitação"}
            </button>
          </footer>
        </form>
      </section>
    </main>
  );
}