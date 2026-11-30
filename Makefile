all: run

run: manifest.json content.js mediasession.js LICENSE
	zip firefoxpkg.zip manifest.json content.js mediasession.js LICENSE icons/*

clean:
	$(RM) firefoxpkg.zip
