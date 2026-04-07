import React, {useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import {useCows} from '../context/CowContext';
import {CowSex, CowStatus} from '../types';
import {Colors, Fonts, Radius, Spacing} from '../theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'AddCow'>;
};

// ─── Form Field Components ────────────────────────────────────────────────────
function FieldLabel({
  label,
  required,
}: {
  label: string;
  required?: boolean;
}) {
  return (
    <Text style={fieldStyles.label}>
      {label}
      {required && <Text style={fieldStyles.required}> *</Text>}
    </Text>
  );
}

function SegmentControl<T extends string>({
  options,
  value,
  onChange,
  colorMap,
}: {
  options: T[];
  value: T;
  onChange: (v: T) => void;
  colorMap?: Record<T, string>;
}) {
  return (
    <View style={fieldStyles.segmentRow}>
      {options.map(opt => {
        const active = value === opt;
        const color = colorMap?.[opt] ?? Colors.primary;
        return (
          <TouchableOpacity
            key={opt}
            style={[
              fieldStyles.segmentBtn,
              active && {backgroundColor: color, borderColor: color},
            ]}
            onPress={() => onChange(opt)}
            activeOpacity={0.75}>
            <Text
              style={[
                fieldStyles.segmentText,
                active && fieldStyles.segmentTextActive,
              ]}>
              {opt}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const fieldStyles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: Spacing.xs,
  },
  required: {
    color: Colors.statusDeceased,
  },
  segmentRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    flexWrap: 'wrap',
  },
  segmentBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  segmentText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  segmentTextActive: {
    color: Colors.textInverse,
    fontWeight: '700',
  },
});

// ─── Main Screen ─────────────────────────────────────────────────────────────
interface FormState {
  earTag: string;
  sex: CowSex;
  pen: string;
  status: CowStatus;
  weight: string;
}

interface FormErrors {
  earTag?: string;
  pen?: string;
  weight?: string;
}

const SEX_OPTIONS: CowSex[] = ['Female', 'Male'];
const STATUS_OPTIONS: CowStatus[] = ['Active', 'In Treatment', 'Deceased'];
const SEX_COLOR_MAP: Record<CowSex, string> = {
  Female: '#DB2777',
  Male: '#2563EB',
};
const STATUS_COLOR_MAP: Record<CowStatus, string> = {
  Active: Colors.statusActive,
  'In Treatment': Colors.statusTreatment,
  Deceased: Colors.statusDeceased,
};

const AddCowScreen: React.FC<Props> = ({navigation}) => {
  const {addCow, isEarTagUnique} = useCows();

  const [form, setForm] = useState<FormState>({
    earTag: '',
    sex: 'Female',
    pen: '',
    status: 'Active',
    weight: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const update = (key: keyof FormState) => (val: string) => {
    setForm(prev => ({...prev, [key]: val}));
    if (errors[key as keyof FormErrors]) {
      setErrors(prev => ({...prev, [key]: undefined}));
    }
  };

  function validate(): boolean {
    const newErrors: FormErrors = {};

    const trimmedTag = form.earTag.trim();
    if (!trimmedTag) {
      newErrors.earTag = 'Ear tag is required';
    } else if (!isEarTagUnique(trimmedTag)) {
      newErrors.earTag = 'This ear tag already exists';
    }

    if (!form.pen.trim()) {
      newErrors.pen = 'Pen is required';
    }

    if (form.weight) {
      const w = parseFloat(form.weight);
      if (isNaN(w) || w <= 0) {
        newErrors.weight = 'Weight must be a positive number';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSave() {
    if (!validate()) {
      return;
    }

    setSubmitting(true);
    const result = await addCow({
      earTag: form.earTag.trim().toUpperCase(),
      sex: form.sex,
      pen: form.pen.trim(),
      status: form.status,
      weight: form.weight ? parseFloat(form.weight) : undefined,
    });
    setSubmitting(false);

    if (result.success) {
      Alert.alert(
        '✅ Cow Added',
        `${form.earTag.trim().toUpperCase()} has been added to the catalog.`,
        [{text: 'OK', onPress: () => navigation.goBack()}],
      );
    } else {
      Alert.alert('Error', result.error ?? 'Something went wrong');
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.cancelBtn}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Cow</Text>
        <TouchableOpacity
          onPress={handleSave}
          disabled={submitting}
          style={[styles.saveBtn, submitting && styles.saveBtnDisabled]}>
          <Text style={styles.saveBtnText}>
            {submitting ? 'Saving…' : 'Save'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        {/* Ear Tag */}
        <View style={styles.field}>
          <FieldLabel label="Ear Tag" required />
          <TextInput
            style={[styles.input, errors.earTag && styles.inputError]}
            placeholder="e.g. TAG-007"
            placeholderTextColor={Colors.textMuted}
            value={form.earTag}
            onChangeText={update('earTag')}
            autoCapitalize="characters"
            autoCorrect={false}
            returnKeyType="next"
          />
          {errors.earTag && (
            <Text style={styles.errorText}>⚠ {errors.earTag}</Text>
          )}
          <Text style={styles.hint}>Must be unique across the catalog</Text>
        </View>

        {/* Sex */}
        <View style={styles.field}>
          <FieldLabel label="Sex" required />
          <SegmentControl
            options={SEX_OPTIONS}
            value={form.sex}
            onChange={v => setForm(prev => ({...prev, sex: v}))}
            colorMap={SEX_COLOR_MAP}
          />
        </View>

        {/* Pen */}
        <View style={styles.field}>
          <FieldLabel label="Pen" required />
          <TextInput
            style={[styles.input, errors.pen && styles.inputError]}
            placeholder="e.g. Pen A"
            placeholderTextColor={Colors.textMuted}
            value={form.pen}
            onChangeText={update('pen')}
            autoCorrect={false}
            returnKeyType="next"
          />
          {errors.pen && (
            <Text style={styles.errorText}>⚠ {errors.pen}</Text>
          )}
        </View>

        {/* Status */}
        <View style={styles.field}>
          <FieldLabel label="Status" required />
          <SegmentControl
            options={STATUS_OPTIONS}
            value={form.status}
            onChange={v => setForm(prev => ({...prev, status: v}))}
            colorMap={STATUS_COLOR_MAP}
          />
          <Text style={styles.hint}>Defaults to Active</Text>
        </View>

        {/* Weight (optional) */}
        <View style={styles.field}>
          <FieldLabel label="Current Weight (optional)" />
          <View style={styles.weightInputWrap}>
            <TextInput
              style={[
                styles.input,
                styles.weightInput,
                errors.weight && styles.inputError,
              ]}
              placeholder="e.g. 450"
              placeholderTextColor={Colors.textMuted}
              value={form.weight}
              onChangeText={update('weight')}
              keyboardType="decimal-pad"
              returnKeyType="done"
            />
            <Text style={styles.weightUnit}>kg</Text>
          </View>
          {errors.weight && (
            <Text style={styles.errorText}>⚠ {errors.weight}</Text>
          )}
          <Text style={styles.hint}>Must be a positive number if provided</Text>
        </View>

        {/* Preview card */}
        {form.earTag.trim().length > 0 && (
          <View style={styles.preview}>
            <Text style={styles.previewTitle}>Preview</Text>
            <View style={styles.previewCard}>
              <Text style={styles.previewTag}>
                {form.earTag.trim().toUpperCase()}
              </Text>
              <Text style={styles.previewMeta}>
                {form.sex === 'Male' ? '♂' : '♀'} {form.sex} ·{' '}
                {form.pen || 'No pen'} · {form.status}
                {form.weight ? ` · ${form.weight} kg` : ''}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  cancelBtn: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: Fonts.heading,
    fontWeight: '700',
    color: Colors.textInverse,
  },
  saveBtn: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
  },
  saveBtnDisabled: {
    opacity: 0.5,
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
  },
  form: {
    padding: Spacing.lg,
    gap: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  field: {
    gap: Spacing.xs,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  inputError: {
    borderColor: Colors.statusDeceased,
  },
  errorText: {
    fontSize: 13,
    color: Colors.statusDeceased,
    fontWeight: '500',
  },
  hint: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  weightInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  weightInput: {
    flex: 1,
  },
  weightUnit: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    width: 30,
  },
  preview: {
    marginTop: Spacing.sm,
  },
  previewTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  previewCard: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  previewTag: {
    fontSize: 20,
    fontFamily: Fonts.heading,
    fontWeight: '700',
    color: Colors.textInverse,
    marginBottom: 4,
  },
  previewMeta: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
  },
});

export default AddCowScreen;
