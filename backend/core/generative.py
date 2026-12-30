"""Optional, explicitly configured AI provider; outputs are drafts, not grading."""
import json
import requests
from django.conf import settings
class AIUnavailable(Exception):pass
def complete(system,user):
    if not all([settings.AI_API_URL,settings.AI_API_KEY,settings.AI_MODEL]):
        raise AIUnavailable("No AI provider configured.")
    try:
        r=requests.post(settings.AI_API_URL,headers={"Authorization":"Bearer "+settings.AI_API_KEY},json={"model":settings.AI_MODEL,"messages":[{"role":"system","content":system},{"role":"user","content":user}],"max_tokens":900},timeout=(3,20),allow_redirects=False)
        if r.status_code!=200:raise AIUnavailable("AI provider request failed.")
        return str(r.json()["choices"][0]["message"]["content"])[:12000]
    except (requests.RequestException,ValueError,KeyError,IndexError,TypeError) as e:raise AIUnavailable("AI provider is unavailable.") from e
def draft_question(topic,difficulty):
    result=complete('Create a self-contained beginner/intermediate coding problem. Return only JSON with title, description, input_format, output_format, constraints_text. No Markdown. The faculty will review it and write tests manually.',f"Language: {topic.language.name}. Topic: {topic.name}. Difficulty: {difficulty}.")
    try:
        parsed=json.loads(result)
        fields={k:parsed[k] for k in ["title","description","input_format","output_format","constraints_text"]}
        if not all(isinstance(v,str) and len(v)<=4000 for v in fields.values()) or len(fields["title"])>200:raise ValueError()
        return fields
    except (ValueError,KeyError,TypeError) as e:raise AIUnavailable("Provider did not return a valid question draft.") from e
