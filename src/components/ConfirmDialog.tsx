import { Button } from './Button';
import { Dialog, type DialogProps } from './Dialog';
import { Icon } from './Icon';

export type ConfirmDialogProps = Omit<DialogProps, 'children'> & {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export const ConfirmDialog = ({
  title,
  message,
  onConfirm,
  onCancel,
  ...dialogProps
}: ConfirmDialogProps) => (
  <Dialog {...dialogProps}>
    <div className="flex flex-col items-center justify-center gap-2">
      <Icon type="confirm" className="size-8 text-blue-500 mx-auto" />
      <h2 className="flex-1 text-xl text-center">{title}</h2>
      {message && (
        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400 text-center">
          {message}
        </p>
      )}
      <div className="flex justify-center gap-2 mt-2">
        <Button size="sm" type="button" className="" onClick={onConfirm}>
          OK
        </Button>
        <Button size="sm" type="button" className="" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  </Dialog>
);
