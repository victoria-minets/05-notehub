import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import css from './NoteForm.module.css';
import type { NoteTag, CreateNoteRequest } from '../../types/note';

interface NoteFormProps {
  onSubmit: (values: CreateNoteRequest) => void;
  onCancel: () => void;
}

// Допустимі теги
const noteTags: NoteTag[] = ['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'];

export default function NoteForm({ onSubmit, onCancel }: NoteFormProps) {
  const initialValues: CreateNoteRequest = {
    title: '',
    content: '',
    tag: 'Todo',
  };

  const validationSchema = Yup.object({
    title: Yup.string()
      .min(3, 'Title must be at least 3 characters')
      .max(50, 'Title must be at most 50 characters')
      .required('Required'),
    content: Yup.string().max(500, 'Content must be at most 500 characters'),
    tag: Yup.mixed<NoteTag>()
      .oneOf(noteTags, 'Invalid tag')
      .required('Required'),
  });

  const handleSubmit = (values: CreateNoteRequest) => {
    // Приводимо tag до NoteTag, бо select завжди повертає string
    const newNote: CreateNoteRequest = {
      ...values,
      tag: values.tag as NoteTag,
    };
    onSubmit(newNote);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={css.form}>
          <div className={css.formGroup}>
            <label htmlFor="title">Title</label>
            <Field id="title" name="title" className={css.input} />
            <ErrorMessage name="title" component="span" className={css.error} />
          </div>

          <div className={css.formGroup}>
            <label htmlFor="content">Content</label>
            <Field
              as="textarea"
              id="content"
              name="content"
              rows={8}
              className={css.textarea}
            />
            <ErrorMessage
              name="content"
              component="span"
              className={css.error}
            />
          </div>

          <div className={css.formGroup}>
            <label htmlFor="tag">Tag</label>
            <Field as="select" id="tag" name="tag" className={css.select}>
              {noteTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </Field>
            <ErrorMessage name="tag" component="span" className={css.error} />
          </div>

          <div className={css.actions}>
            <button
              type="button"
              className={css.cancelButton}
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={css.submitButton}
              disabled={isSubmitting}
            >
              Create note
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
