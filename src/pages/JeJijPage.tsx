import { useApp } from '../context/AppContext';
import { JE_JIJ_RULES } from '../data/jeJijJouJouw';
import { Card } from '../components/ui/Card';
import { JeJijQuiz } from '../components/grammar/JeJijQuiz';

export function JeJijPage() {
  const { selectedLanguage } = useApp();

  if (selectedLanguage.id !== 'nl') {
    return (
      <div className="py-8">
        <Card className="max-w-md mx-auto p-8 text-center space-y-2">
          <p className="text-2xl">🇳🇱</p>
          <p className="font-semibold text-[#1B1A17]">Dutch only</p>
          <p className="text-sm text-[#6B6860]">
            Je, Jij, Jou & Jouw covers a Dutch-specific grammar distinction — switch to Dutch from the header or Learn menu to practice it.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-8 space-y-8">
      <h1 className="font-serif text-4xl font-semibold text-[#1B1A17] text-center">Je, Jij, Jou & Jouw</h1>
      <p className="text-center text-[#6B6860] max-w-xl mx-auto">
        Dutch has a stressed and an unstressed "you". Use "je" by default; switch to jij, jou or jouw only when the sentence contrasts or emphasizes you.
      </p>

      <div className="max-w-2xl mx-auto grid gap-3 sm:grid-cols-2">
        {JE_JIJ_RULES.map(r => (
          <Card key={r.word} accent={selectedLanguage.color} className="p-5 space-y-2">
            <p className="font-serif text-2xl font-semibold text-[#1B1A17]">{r.word}</p>
            <p className="text-sm font-semibold text-[#1B1A17]">{r.rule}</p>
            <p className="text-xs text-[#6B6860]">{r.detail}</p>
            <p className="text-xs italic text-[#1B1A17] pt-1">{r.example}</p>
            <p className="text-xs text-[#6B6860]">{r.translation}</p>
          </Card>
        ))}
      </div>

      <JeJijQuiz />
    </div>
  );
}
