import { Button, Form, Label, Text, TextArea } from '@/shared/ui';
import { readStorage, writeStorage } from '@/shared/lib/storage';
import { panelClasses } from '@/features/workspace-panel/ui/panelClasses';
import { useState } from 'react';
import { instructionsStorageKey } from '@/features/workspace-panel/constants';
import type { InstructionsFormProps } from '@/features/workspace-panel/types';

export default function InstructionsForm({ close }: InstructionsFormProps) {
  const [saveFailed, setSaveFailed] = useState(false);
  const [instructions, setInstructions] = useState(
    () => readStorage('session', instructionsStorageKey) ?? '',
  );

  return (
    <Form
      className={panelClasses('instructions')}
      onSubmit={(event) => {
        event.preventDefault();
        if (
          writeStorage('session', instructionsStorageKey, instructions.trim())
        ) {
          close();
        } else {
          setSaveFailed(true);
        }
      }}
    >
      <Label className={panelClasses('label')}>
        Notes for this workspace
        <TextArea
          className={panelClasses('field')}
          value={instructions}
          onChange={(event) => setInstructions(event.target.value)}
          rows={5}
        />
      </Label>
      {saveFailed && (
        <Text className={panelClasses('description')} role="alert">
          Couldn’t save your notes. Try again.
        </Text>
      )}
      <Button type="submit" className={panelClasses('save')}>
        Save notes
      </Button>
    </Form>
  );
}
