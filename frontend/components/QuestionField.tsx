import { useEffect, useRef } from 'react';
import {
  Control,
  UseFormRegister,
  UseFormClearErrors,
  useFieldArray,
  useWatch,
  FieldErrors,
  FieldPath,
} from 'react-hook-form';
import type { FormValues } from '../lib/schema';

const TYPE_LABELS = {
  BOOLEAN: 'Boolean (True / False)',
  INPUT: 'Input (Text answer)',
  CHECKBOX: 'Checkbox (Multiple choice)',
} as const;

const BORDER_COLORS = {
  BOOLEAN: 'border-blue-400',
  INPUT: 'border-green-400',
  CHECKBOX: 'border-purple-400',
} as const;

interface Props {
  index: number;
  control: Control<FormValues>;
  register: UseFormRegister<FormValues>;
  clearErrors: UseFormClearErrors<FormValues>;
  onRemove: () => void;
  errors?: FieldErrors<FormValues['questions'][number]>;
}

export default function QuestionField({ index, control, register, clearErrors, onRemove, errors }: Props) {
  const type = useWatch({ control, name: `questions.${index}.type` });

  const {
    fields: optionFields,
    append,
    remove,
  } = useFieldArray({ control, name: `questions.${index}.options` });

  const optionValues = useWatch({ control, name: `questions.${index}.options` });
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    clearErrors(`questions.${index}.options` as FieldPath<FormValues>);
  }, [optionValues]);

  const borderColor = BORDER_COLORS[type as keyof typeof BORDER_COLORS] ?? 'border-gray-300';

  return (
    <div className={`bg-white border-l-4 ${borderColor} rounded-xl p-5 shadow-sm`}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
          Question {index + 1}
        </span>
        <button
          type="button"
          onClick={onRemove}
          className="text-sm text-red-400 hover:text-red-600 font-medium transition-colors"
        >
          Remove
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <input
            {...register(`questions.${index}.text`)}
            placeholder="Enter question text..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {errors?.text && (
            <p className="text-red-500 text-xs mt-1">{errors.text.message}</p>
          )}
        </div>

        <select
          {...register(`questions.${index}.type`)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          {Object.entries(TYPE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        {type === 'BOOLEAN' && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-500">Correct answer</p>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="true"
                  {...register(`questions.${index}.booleanCorrect`)}
                  className="w-4 h-4 accent-blue-600"
                />
                <span className="text-sm">True</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="false"
                  {...register(`questions.${index}.booleanCorrect`)}
                  className="w-4 h-4 accent-blue-600"
                />
                <span className="text-sm">False</span>
              </label>
            </div>
          </div>
        )}

        {type === 'INPUT' && (
          <p className="text-sm text-gray-400 italic">
            Participant will type a free-text answer.
          </p>
        )}

        {type === 'CHECKBOX' && (
          <div className="space-y-2 pt-1">
            <p className="text-xs font-medium text-gray-500">Options</p>
            {optionFields.map((field, optIdx) => (
              <div key={field.id} className="flex items-center gap-2">
                <input
                  {...register(`questions.${index}.options.${optIdx}.text`)}
                  placeholder={`Option ${optIdx + 1}`}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-400"
                />
                <label className="flex items-center gap-1.5 text-sm text-gray-600 whitespace-nowrap cursor-pointer">
                  <input
                    type="checkbox"
                    {...register(`questions.${index}.options.${optIdx}.isCorrect`)}
                    className="rounded accent-indigo-600"
                  />
                  Correct
                </label>
                <button
                  type="button"
                  onClick={() => remove(optIdx)}
                  className="text-red-400 hover:text-red-600 text-lg leading-none font-bold"
                >
                  ×
                </button>
              </div>
            ))}

            {(() => {
              const o = errors?.options as { message?: string; root?: { message?: string } } | undefined;
              const msg = o?.message ?? o?.root?.message;
              return msg ? <p className="text-red-500 text-xs">{msg}</p> : null;
            })()}

            <button
              type="button"
              onClick={() => append({ text: '', isCorrect: false })}
              className="text-indigo-600 text-sm hover:underline"
            >
              + Add option
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
