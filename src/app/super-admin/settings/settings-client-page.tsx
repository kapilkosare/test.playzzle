
'use client';

import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Text } from 'lucide-react';
import type { SiteSettings, PuzzleNameDisplay } from './actions';

export function SettingsClientPage({ settings }: { settings: SiteSettings }) {
  const [nameDisplay, setNameDisplay] = useState<PuzzleNameDisplay>(settings.puzzleNameDisplay);

  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div className="space-y-0.5">
        <Label className="text-base flex items-center gap-2">
          <Text className="w-5 h-5" />
          Puzzle Display Name
        </Label>
        <p className="text-sm text-muted-foreground">
          Choose how puzzle names are displayed across the site.
        </p>
      </div>
      <Select name="puzzleNameDisplay" defaultValue={settings.puzzleNameDisplay} onValueChange={(value) => setNameDisplay(value as PuzzleNameDisplay)}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select a display format" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="formatted">Formatted Title (e.g., "Bengal Cat")</SelectItem>
          <SelectItem value="generic">Generic Title (e.g., "Puzzle")</SelectItem>
          <SelectItem value="filename">Original Filename (e.g., "_pro_bengal-cat.jpg")</SelectItem>
        </SelectContent>
      </Select>
      
      {nameDisplay === 'generic' && (
        <div className="space-y-2 pt-2">
          <Label htmlFor="puzzleGenericName">Custom Generic Name</Label>
          <Input 
            id="puzzleGenericName"
            name="puzzleGenericName" 
            defaultValue={settings.puzzleGenericName} 
            placeholder="e.g., My Awesome Puzzle"
          />
          <p className="text-xs text-muted-foreground">
            This name will be used when "Generic Title" is selected.
          </p>
        </div>
      )}
    </div>
  );
}
