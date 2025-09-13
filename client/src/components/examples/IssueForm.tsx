import IssueForm from '../IssueForm'

export default function IssueFormExample() {
  return (
    <IssueForm
      onSubmit={(data) => console.log('Issue submitted:', data)}
      onCancel={() => console.log('Form cancelled')}
    />
  )
}