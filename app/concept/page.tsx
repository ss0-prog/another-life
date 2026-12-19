import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Section } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "コンセプト",
  alternates: { canonical: "/concept" },
  description: "人生シミュレーションゲーム。",
};

export default function ConceptPage() {
  return (
    <PageShell title="コンセプト">
      <Section title="無数の「if」の先へ">
        <p className="cq"><span className="fancy-underline fit-line">ここは、無数の「if」の数だけ存在する、別の宇宙のあなたと出会う場所。</span></p>
        <p>量子力学の「多世界解釈」では、<br />私たちが人生で決断を下すたび、宇宙は枝分かれしていくと考えられています。</p>
        <p>今日とった選択。あの日、あの時の決断……。<br />あなたが選ばなかった無数の選択肢の先には、<br />今も「もう一人のあなた」が生きる平行宇宙(マルチバース)が広がっているのかもしれません。</p>
        <p>さあ、別の宇宙のあなたに会いに行ってみましょう。</p>
      </Section>

      <Section title="このサイトでできること">
        <p>「別の宇宙のあなた」は、人生の中にある無数のターニングポイントからやり直しをする体験ができるシミュレーションサイトです。</p>
        <p>公的機関から抽出した実際の統計をもとにシミュレートします。</p>
      </Section>

      <Section title="遊び方">
        <ol className="list-decimal space-y-4 pl-6">
          <li>
            まず、現在のあなたについて入力してみましょう。入力の詳しさは、「簡単に」(約11問)・「普通」(約19問)・「詳しく」(約28問)から選べます。年齢、生まれた場所、性別、先天性の持病、MBTI(わかれば)、学歴、仕事、住まい、家族、貯金などを答えます。答えたくない項目は自由に飛ばせます。（未入力でも遊べます）
            <span className="mt-1 block text-sm leading-7 text-dim">※ ここで入力したデータは、このサイトのシミュレーション以外には使いません。</span>
          </li>
          <li>
            「あのとき別の道を選んでいたら...」と思う場面(ターニングポイント)を選びます。当時の進路・仕事・結婚・住んでいた場所などを入力してみましょう。
          </li>
          <li>
            貯金を架空の株価で運用したり、習い事・趣味・アルバイトを始めたり、出かけて人と出会ったりできます。画面の「活動」と「資産」から自由に選べます。ぜひ色々と試してみてください。
          </li>
          <li>
            最期まで進んだら、その人生の最終的なレポートが読めます。収入・資産・寿命・結婚と子どもに関する情報を、世の中の統計と比べることもできます。
          </li>
          <li>
            シミュレート中に解除した実績は「コレクション」に集まります。
          </li>
        </ol>
      </Section>

      <Section>
        <ul className="list-disc space-y-3 pl-6">
          <li>
            <strong className="text-warm">人間万事塞翁が馬</strong>どんな人生が良い、悪いなどといった評価は一切いたしません。
          </li>
          <li>
            <strong className="text-warm">運命は、人生ごとに別々。</strong>寿命や事故・急病といった運命のいたずらは、その人生ごとに個別に決まります。若くして亡くなることも確率によっては起こりえます。
          </li>
          <li>
            <strong className="text-warm">出典</strong>もとにした統計については、<Link href="/sources" className="underline underline-offset-4 hover:text-warm">データについて</Link>のページに記載。
          </li>
        </ul>
      </Section>

      <Section title="ご注意">
        <p>ここでのシミュレートは、日本の統計的な傾向と設計上の仮定にもとづくものです。実在の人生を予測するものではありません。株価は架空のものであり、投資の助言や未来予想ではありません。</p>
        <p>死や病気等のイベントも統計に従って起こります。</p>
      </Section>
    </PageShell>
  );
}
