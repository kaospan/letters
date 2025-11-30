import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Volume2, Settings as SettingsIcon } from "lucide-react";
import type { GameSettings } from "@/lib/gameTypes";

interface SettingsDialogProps {
    isOpen: boolean;
    onClose: () => void;
    settings: GameSettings;
    onSettingsChange: (settings: GameSettings) => void;
    availableVoices: SpeechSynthesisVoice[];
}

export const SettingsDialog = ({
    isOpen,
    onClose,
    settings,
    onSettingsChange,
    availableVoices,
}: SettingsDialogProps) => {
    const updateSetting = <K extends keyof GameSettings>(
        key: K,
        value: GameSettings[K]
    ) => {
        onSettingsChange({ ...settings, [key]: value });
    };

    // Filter for English female voices
    const femaleVoices = availableVoices.filter(
        (voice) =>
            (voice.lang.startsWith("en-") || voice.lang.startsWith("en")) &&
            (voice.name.toLowerCase().includes("female") ||
                voice.name.toLowerCase().includes("samantha") ||
                voice.name.toLowerCase().includes("victoria") ||
                voice.name.toLowerCase().includes("karen") ||
                voice.name.toLowerCase().includes("susan") ||
                voice.name.toLowerCase().includes("zira") ||
                voice.name.toLowerCase().includes("hazel"))
    );

    const voicesToShow = femaleVoices.length > 0 ? femaleVoices : availableVoices;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-2xl">
                        <SettingsIcon className="w-6 h-6" />
                        Game Settings
                    </DialogTitle>
                    <DialogDescription>
                        Customize your learning experience
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    {/* Volume Control */}
                    <div className="space-y-3">
                        <Label className="flex items-center gap-2 text-base font-semibold">
                            <Volume2 className="w-4 h-4" />
                            Voice Volume
                        </Label>
                        <div className="flex items-center gap-4">
                            <Slider
                                value={[settings.volume * 100]}
                                onValueChange={([value]) => updateSetting("volume", value / 100)}
                                max={100}
                                step={5}
                                className="flex-1"
                            />
                            <span className="text-sm font-medium w-12 text-right">
                                {Math.round(settings.volume * 100)}%
                            </span>
                        </div>
                    </div>

                    {/* Sound Effects */}
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="sound-effects" className="text-base font-semibold">
                                Sound Effects
                            </Label>
                            <p className="text-sm text-muted-foreground">
                                Play sounds for correct/incorrect answers
                            </p>
                        </div>
                        <Switch
                            id="sound-effects"
                            checked={settings.soundEffectsEnabled}
                            onCheckedChange={(checked) =>
                                updateSetting("soundEffectsEnabled", checked)
                            }
                        />
                    </div>

                    {/* Phonics Mode */}
                    <div className="space-y-3">
                        <Label className="text-base font-semibold">Learning Mode</Label>
                        <Select
                            value={settings.phonicsMode}
                            onValueChange={(value: "letter-name" | "letter-sound") =>
                                updateSetting("phonicsMode", value)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="letter-name">
                                    <div>
                                        <div className="font-medium">Letter Names</div>
                                        <div className="text-xs text-muted-foreground">
                                            "A", "B", "C" (Standard)
                                        </div>
                                    </div>
                                </SelectItem>
                                <SelectItem value="letter-sound">
                                    <div>
                                        <div className="font-medium">Letter Sounds (Phonics)</div>
                                        <div className="text-xs text-muted-foreground">
                                            "ah", "buh", "kuh" (Advanced)
                                        </div>
                                    </div>
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Voice Selection */}
                    {voicesToShow.length > 0 && (
                        <div className="space-y-3">
                            <Label className="text-base font-semibold">Voice Selection</Label>
                            <Select
                                value={settings.voiceName || "default"}
                                onValueChange={(value) =>
                                    updateSetting("voiceName", value === "default" ? null : value)
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="max-h-60">
                                    <SelectItem value="default">Default Voice</SelectItem>
                                    {voicesToShow.map((voice) => (
                                        <SelectItem key={voice.name} value={voice.name}>
                                            {voice.name} ({voice.lang})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    {/* Show Example Words */}
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="example-words" className="text-base font-semibold">
                                Show Example Words
                            </Label>
                            <p className="text-sm text-muted-foreground">
                                Display word examples after correct answers
                            </p>
                        </div>
                        <Switch
                            id="example-words"
                            checked={settings.showExampleWords}
                            onCheckedChange={(checked) =>
                                updateSetting("showExampleWords", checked)
                            }
                        />
                    </div>

                    {/* Colorblind Mode */}
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="colorblind" className="text-base font-semibold">
                                Colorblind Mode
                            </Label>
                            <p className="text-sm text-muted-foreground">
                                Use patterns for color feedback
                            </p>
                        </div>
                        <Switch
                            id="colorblind"
                            checked={settings.colorblindMode}
                            onCheckedChange={(checked) =>
                                updateSetting("colorblindMode", checked)
                            }
                        />
                    </div>

                    {/* Haptic Feedback */}
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="haptic" className="text-base font-semibold">
                                Haptic Feedback
                            </Label>
                            <p className="text-sm text-muted-foreground">
                                Vibrate on touchscreen devices
                            </p>
                        </div>
                        <Switch
                            id="haptic"
                            checked={settings.hapticFeedback}
                            onCheckedChange={(checked) =>
                                updateSetting("hapticFeedback", checked)
                            }
                        />
                    </div>

                    {/* Enhanced Clarity */}
                    <div className="flex items-center justify-between">
                        <div>
                            <Label htmlFor="enhanced-clarity" className="text-base font-semibold">
                                Enhanced Clarity Mode
                            </Label>
                            <p className="text-sm text-muted-foreground">
                                Extra emphasis to distinguish similar letters (B/D, P/T)
                            </p>
                        </div>
                        <Switch
                            id="enhanced-clarity"
                            checked={settings.enhancedClarity}
                            onCheckedChange={(checked) =>
                                updateSetting("enhancedClarity", checked)
                            }
                        />
                    </div>
                </div>                <div className="flex justify-end pt-4 border-t">
                    <Button onClick={onClose} size="lg" className="px-8">
                        Done
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};
