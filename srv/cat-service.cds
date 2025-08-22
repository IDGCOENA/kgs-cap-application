service GenAIService {
    action post_unstructured_data(prompt:String) returns String;
    action post_structured_data(prompt:String) returns String;
}
