import models, database
from sqlalchemy import MetaData, Table

print("Dropping tables...")
try:
    website_tests = Table('website_tests', models.Base.metadata, autoload_with=database.engine)
    website_tests.drop(database.engine)
except Exception as e:
    print(e)
    
try:
    chatbot_tests = Table('chatbot_tests', models.Base.metadata, autoload_with=database.engine)
    chatbot_tests.drop(database.engine)
except Exception as e:
    print(e)

print("Recreating all tables...")
models.Base.metadata.create_all(bind=database.engine)
print("Done!")
