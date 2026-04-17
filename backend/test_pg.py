import psycopg2

uri = "postgresql://smart_agriculture_user:12345@localhost:5432/smart_agriculture_db"
print("URI repr:", repr(uri))

conn = psycopg2.connect(uri)
cur = conn.cursor()
cur.execute("select current_database(), current_user, inet_server_addr(), inet_server_port()")
print(cur.fetchone())
cur.close()
conn.close()
print("OK")