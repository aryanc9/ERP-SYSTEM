export async function getElections(){
  // replace with `api.get('/elections')` when backend ready
  return Promise.resolve([
    { id: 'e1', title: 'Council President 2025', description: 'Choose your president', candidates: [{id:'c1', name:'John'}, {id:'c2', name:'Jane'}] }
  ])
}
export async function submitVote(electionId, candidateId){
  // POST to backend in real app
  return Promise.resolve({ success: true })
}