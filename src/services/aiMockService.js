export function getAssistantReply(prompt) {
  if (/market|thailand|partner|lead/i.test(prompt)) {
    return 'AI Simulation: Start with a clear partner profile: import capability, premium grocery or health retail coverage, and relevant food category experience. Compare each lead against the same criteria, record evidence and source links, then flag assumptions for mentor review.'
  }
  if (/email|write|communication/i.test(prompt)) {
    return 'AI Simulation: Keep the first email brief: why you chose this partner, one relevant GreenBite product benefit, and a specific low-effort next step. Do not make unsupported health claims or share unapproved pricing.'
  }
  return 'AI Simulation: Break the task into a clear objective, supporting evidence, and a practical recommendation. Check the GreenBite knowledge base, state any assumptions, and ask your mentor to review external-facing decisions.'
}
