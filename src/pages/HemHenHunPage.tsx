import { useApp } from '../context/AppContext';
import { HEM_HEN_HUN_RULES } from '../data/hemHenHun';
import { Card } from '../components/ui/Card';
import { HemHenHunQuiz } from '../components/grammar/HemHenHunQuiz';

export function HemHenHunPage() {
  const { selectedLanguage } = useApp();

  if (selectedLanguage.id !== 'nl') {
    return (
      <div className="py-8">
        <Card className="max-w-md mx-auto p-8 text-center space-y-2">
          <p className="text-2xl">🇳🇱</p>
          <p className="font-semibold text-[#1B1A17]">Dutch only</p>
          <p className="text-sm text-[#6B6860]">
            Hem, Hen & Hun covers a Dutch-specific grammar distinction — switch to Dutch from the header or Learn menu to practice it.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-8 space-y-8">
      <h1 className="font-serif text-4xl font-semibold text-[#1B1A17] text-center">Hem, Hen & Hun</h1>
      <p className="text-center text-[#6B6860] max-w-xl mx-auto">
        Dutch splits "him/them" three ways depending on number and grammatical role — a classic trip-up even for native speakers.
      </p>

      <div className="max-w-2xl mx-auto grid gap-3 sm:grid-cols-3">
        {HEM_HEN_HUN_RULES.map(r => (
          <Card key={r.word} accent={selectedLanguage.color} className="p-5 space-y-2">
            <p className="font-serif text-2xl font-semibold text-[#1B1A17]">{r.word}</p>
            <p className="text-sm font-semibold text-[#1B1A17]">{r.rule}</p>
            <p className="text-xs text-[#6B6860]">{r.detail}</p>
            <p className="text-xs italic text-[#1B1A17] pt-1">{r.example}</p>
            <p className="text-xs text-[#6B6860]">{r.translation}</p>
          </Card>
        ))}
      </div>

      <HemHenHunQuiz />
    </div>
  );
}
